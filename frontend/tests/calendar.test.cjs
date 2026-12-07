const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const ts = require('typescript');

function load(relative, imports = {}) {
  const file = path.join(__dirname, '../src', relative);
  const module = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, Date, Intl,
    require: name => { assert.ok(name in imports, name); return imports[name]; },
  });
  return module.exports;
}
const plain = value => JSON.parse(JSON.stringify(value));

test('calendar client keeps the API contract for list, detail, create and patch', async () => {
  const requests = [];
  const api = load('api/calendar.ts', { '../progress/changes': { notifyProgressChanged() {} }, './client': { apiRequest: async (...args) => {
    requests.push(args);
    const entry = { record_id: 8, user_id: 1, date: '2026-10-29', status: 'sober', trigger_category: null,
      drinks: [], comment: null, created_at: '2026-10-29T10:00:00Z' };
    return args[0].includes('?') ? { items: [entry], total: 1, limit: 100, offset: 0 } : entry;
  } } });
  await api.listEntries('2026-10-01', '2026-10-31');
  await api.getEntry(8);
  await api.createEntry({ date: '2026-10-29', status: 'relapse', drinks: [], trigger_category: null, comment: null });
  await api.updateEntry(8, { status: 'relapse', trigger_category: 'stress' });
  assert.equal(requests[0][0], '/calendar/entries?from=2026-10-01&to=2026-10-31&limit=100&offset=0');
  assert.equal(requests[1][0], '/calendar/entries/8');
  assert.equal(requests[2][1].method, 'POST');
  assert.equal(requests[3][1].method, 'PATCH');
  assert.deepEqual(JSON.parse(requests[3][1].body), { status: 'relapse', trigger_category: 'stress' });
});

test('creation accepts only relapse and keeps a comment only for other', () => {
  const { entryPayload, showTriggerComment } = load('calendar/rules.ts');
  const draft = { date: '2026-10-29', status: 'relapse', trigger_category: 'other',
    drinks: [], comment: ' note ' };
  const deadline = Date.parse('2026-10-30T21:00:00Z');
  const payload = value => plain(entryPayload(value, '2026-10-01', '2026-10-29', deadline));
  assert.deepEqual(payload(draft),
    { date: draft.date, status: 'relapse', trigger_category: 'other', drinks: [], comment: 'note' });
  for (const trigger_category of [null, 'stress', 'holiday', 'social']) {
    assert.equal(payload({ ...draft, trigger_category }).comment, null);
    assert.equal(showTriggerComment('relapse', trigger_category), false);
  }
  assert.equal(showTriggerComment('relapse', 'other'), true);
  assert.equal(showTriggerComment('sober', 'other'), false);
  assert.throws(() => payload({ ...draft, status: 'sober' }));
  assert.equal(payload({ ...draft, comment: '  ' }).comment, null);
});

test('form rejects impossible, future and pre-tracking dates, invalid volumes and long comments', () => {
  const { entryPayload } = load('calendar/rules.ts');
  const draft = { date: '2026-10-29', status: 'relapse', trigger_category: null, drinks: [], comment: '' };
  const deadline = Date.parse('2026-10-30T21:00:00Z');
  for (const date of ['2026-02-30', '2026-10-30', '2026-09-30', 'wrong']) {
    assert.throws(() => entryPayload({ ...draft, date }, '2026-10-01', '2026-10-29', deadline));
  }
  for (const volume of ['', '0', '-1', '1.5', '1e3', 'abc']) {
    assert.throws(() => entryPayload({ ...draft, drinks: [{ type: 'beer', volume }] }, '2026-10-01', '2026-10-29', deadline));
  }
  assert.throws(() => entryPayload({ ...draft, trigger_category: 'other', comment: 'x'.repeat(2001) }, '2026-10-01', '2026-10-29', deadline));
});

test('48 hours is inclusive and a second later editing is forbidden', () => {
  const { canEdit } = load('calendar/rules.ts');
  const entryDate = '2026-10-27';
  assert.equal(canEdit(entryDate, Date.parse('2026-10-28T22:00:00Z')), true);
  assert.equal(canEdit(entryDate, Date.parse('2026-10-28T22:00:01Z')), false);
  assert.equal(canEdit('invalid', Date.now()), false);
});

test('creation rejects entries after 48 hours from the selected Kyiv date', () => {
  const { entryPayload } = load('calendar/rules.ts');
  const draft = { date: '2026-10-27', status: 'relapse', trigger_category: null,
    drinks: [], comment: '' };
  const deadline = Date.parse('2026-10-28T22:00:00Z');
  assert.doesNotThrow(() => entryPayload(draft, '2026-10-01', '2026-10-29', deadline));
  assert.throws(() => entryPayload(draft, '2026-10-01', '2026-10-29', deadline + 1000));
});

test('48-hour date window uses elapsed time across Kyiv daylight-saving changes', () => {
  const { canEdit } = load('calendar/rules.ts');
  assert.equal(canEdit('2026-03-28', Date.parse('2026-03-29T22:00:00Z')), true);
  assert.equal(canEdit('2026-03-28', Date.parse('2026-03-29T22:00:01Z')), false);
  assert.equal(canEdit('2026-10-24', Date.parse('2026-10-25T21:00:00Z')), true);
  assert.equal(canEdit('2026-10-24', Date.parse('2026-10-25T21:00:01Z')), false);
});

test('dates use Kyiv and missing records are calculated only inside tracking range', () => {
  const { kyivDate, dayStatus } = load('calendar/rules.ts');
  assert.equal(kyivDate(new Date('2026-10-29T22:30:00Z')), '2026-10-30');
  assert.equal(dayStatus('2026-10-29', undefined, '2026-10-01', '2026-10-29'), 'sober');
  assert.equal(dayStatus('2026-09-30', undefined, '2026-10-01', '2026-10-29'), 'empty');
  assert.equal(dayStatus('2026-10-30', undefined, '2026-10-01', '2026-10-29'), 'empty');
  assert.equal(dayStatus('2026-10-29', { status: 'relapse' }, '2026-10-01', '2026-10-29'), 'relapse');
});

test('changing months selects the first day of the new month, including year rollover', () => {
  const { shiftedMonth } = load('calendar/rules.ts');
  assert.equal(shiftedMonth(2026, 9, 1).selectedDate, '2026-11-01');
  assert.equal(shiftedMonth(2026, 11, 1).selectedDate, '2027-01-01');
  assert.equal(shiftedMonth(2026, 0, -1).selectedDate, '2025-12-01');
});

test('navigation waits for session restore before mounting protected routes', () => {
  function ScreenState() {}
  function Stack() {}
  Stack.Screen = function Screen() {};
  Stack.Protected = function Protected() {};
  const jsx = (type, props) => ({ type, props });
  let auth = { user: null, loading: true, restoreError: false };
  const root = load('app/_layout.tsx', {
    'react/jsx-runtime': { jsx, jsxs: jsx },
    'expo-router': { Stack, usePathname:()=>'/home' },
    '../components/navigation/BackButton': {BackButton(){}},
    '../navigation/back': {showBack:()=>false},
    '../audio/tapSound': { useTapAudio() {} },
    '../constants/visualTheme': {useVisualTheme:()=>({colors:{background:'#141210'}})},
    '../auth/AuthProvider': { AuthProvider() {}, useAuth: () => auth },
    '../components/ui/ScreenState': { ScreenState },
    '../profile/ProfileProvider': { ProfileProvider() {} },
  });
  const navigation = root.default().props.children.props.children.type;
  assert.equal(navigation().type, ScreenState);
  assert.equal(navigation().props.state, 'loading');
  auth = { user: { role: 'user' }, loading: false, restoreError: false };
  assert.equal(navigation().type, Stack);
  auth = { user: null, loading: false, restoreError: true, retryRestore: async () => {} };
  assert.equal(navigation().props.state, 'error');
  const activeScreens = node => {
    if (!node) return [];
    if (Array.isArray(node)) return node.flatMap(activeScreens);
    if (node.type === Stack.Protected && !node.props.guard) return [];
    return node.props?.name ? [node.props.name] : activeScreens(node.props?.children);
  };
  auth = { user: { role: 'user' }, loading: false, restoreError: false, onboardingPending: false };
  assert.equal(activeScreens(navigation()).filter(name => name === 'messages').length, 1);
  auth = { ...auth, onboardingPending: true };
  assert.ok(!activeScreens(navigation()).includes('messages'));
  auth = { ...auth, user: { role: 'admin' }, onboardingPending: false };
  assert.ok(!activeScreens(navigation()).includes('messages'));
  auth = { ...auth, user: null };
  assert.ok(!activeScreens(navigation()).includes('messages'));

});

test('entry details do not fall back to black text', () => {
  const detail = fs.readFileSync(
    path.join(__dirname, '../src/app/entry/[record_id].tsx'), 'utf8',
  );
  const styles = fs.readFileSync(
    path.join(__dirname, '../src/calendar/styles.ts'), 'utf8',
  );
  assert.match(styles, /detailValue:\s*\{[^}]*color:\s*theme\.colors\.detail/);
  assert.equal((detail.match(/style=\{styles\.detailValue\}/g) ?? []).length, 6);
  assert.doesNotMatch(detail, /<Text\b(?![^>]*\bstyle=)[^>]*>/);
});

test('sober days use mint backgrounds and readable dark numbers', () => {
  const calendar = fs.readFileSync(
    path.join(__dirname, '../src/app/(tabs)/calendar.tsx'), 'utf8',
  );
  assert.match(calendar, /soberDay:\s*\{\s*backgroundColor:\s*theme\.colors\.soberSurface/);
  assert.match(calendar, /soberDayText:\s*\{\s*color:\s*theme\.colors\.soberText/);
  assert.match(calendar, /status === 'sober' && styles\.soberDay,/);
  assert.match(calendar, /isSelected && styles\.selectedDayText,\s*status === 'sober' && styles\.soberDayText/);
  assert.match(calendar, /style=\{\[styles\.legendDot, styles\.soberDay\]\}/);
});

test('status fields expose only relapse on creation and both statuses on edit', () => {
  const jsx = (type, props) => ({ type, props });
  const { StatusFields } = load('calendar/StatusFields.tsx', {
    'react/jsx-runtime': { jsx, jsxs: jsx, Fragment: 'Fragment' },
    '../components/visual/GlassCard': { GlassCard: 'Card' },
    'react-native': { Text: 'Text', View: 'View' },
    // Згенеровано Codex за даними Марії.
    '../components/ui/TapPressable': { Pressable: 'Pressable' },
    './rules': load('calendar/rules.ts'), './styles': { useCalendarStyles: () => ({}) },
  });
  const nodes = node => !node || typeof node !== 'object' ? [] :
    Array.isArray(node) ? node.flatMap(nodes) : [node, ...nodes(node.props?.children)];
  const props = { status: 'relapse', trigger: null, disabled: false, onStatus() {}, onTrigger() {} };
  const labels = mode => nodes(StatusFields({ ...props, mode })).filter(n => n.type === 'Pressable')
    .slice(0, mode === 'create' ? 1 : 2).map(n => n.props.children.props.children);
  assert.deepEqual(labels('create'), ['Випив']);
  assert.deepEqual(labels('edit'), ['Тверезість', 'Випив']);
});

test('calendar dates outside tracking are disabled and comment visibility is conditional', () => {
  const { dayStatus } = load('calendar/rules.ts');
  assert.equal(dayStatus('2026-10-30', { status: 'relapse' }, '2026-10-01', '2026-10-29'), 'empty');
  const calendar = fs.readFileSync(path.join(__dirname, '../src/app/(tabs)/calendar.tsx'), 'utf8');
  assert.doesNotMatch(calendar, /без позначки|немає позначки/i);
  assert.match(calendar, /disabled=\{status === 'empty'\}/);
  const form = fs.readFileSync(path.join(__dirname, '../src/app/add-entry.tsx'), 'utf8');
  assert.match(form, /showTriggerComment\(status, trigger\) && <GlassCard/);
  assert.match(form, /useState<DayStatus>\('relapse'\)/);
});
