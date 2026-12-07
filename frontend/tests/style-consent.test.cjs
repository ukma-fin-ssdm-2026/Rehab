// Згенеровано Codex за даними Марії.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const ts = require('typescript');

function setup(screen) {
  const states = [], refs = [], changes = [];
  let cursor = 0, refCursor = 0, refreshes = 0, rejectSave = false;
  let profile = { user_id: 1, message_style: 'formal', email_reminders_enabled: false, email: 'test@example.test' };
  const jsx = (type, props) => ({ type, props });
  const imports = {
    react: {
      useState: initial => {
        const i = cursor++;
        if (!(i in states)) states[i] = initial;
        return [states[i], value => { states[i] = value; }];
      },
      useRef: initial => {
        const i = refCursor++;
        return refs[i] ?? (refs[i] = { current: initial });
      },
    },
    '../../components/visual/ScreenScrollView': { ScreenScrollView: 'ScrollView' },
    '../../components/visual/GlassCard': { GlassCard: 'Card' },
    'react/jsx-runtime': { jsx, jsxs: jsx, Fragment: 'Fragment' },
    'react-native': { Modal: 'Modal', Platform: { OS: 'web' }, Text: 'Text', View: 'View', Switch: 'Switch' },
    '../../components/ui/TapPressable': { Pressable: 'Pressable' },
    '../../audio/tapSound': { playTapSound() {} },
    '../../api/profile': { updateProfilePreferences: async value => {
      if (rejectSave) throw new Error('Save failed');
      changes.push(JSON.parse(JSON.stringify(value)));
      return { ...profile, ...value };
    } },
    '../../components/ui/Button': { Button: 'Button' },
    '../../components/ui/ScreenState': { ScreenState: 'ScreenState' },
    '../../constants/visualTheme': { useVisualTheme: () => ({ id: 'formal', colors: {} }) },
    '../../profile/styles': { useProfileStyles: () => ({}) },
    '../../profile/ProfileProvider': { useProfile: () => ({
      profile, loading: false, refreshProfile: async updated => { refreshes++; profile = updated; },
    }) },
  };
  const file = path.join(__dirname, '../src/app/profile', screen + '.tsx');
  const module = { exports: {} };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, { module, exports: module.exports, Error, require: name => {
    assert.ok(name in imports, name);
    return imports[name];
  } });
  function all(node, out = []) {
    if (!node || typeof node !== 'object') return out;
    if (Array.isArray(node)) { node.forEach(x => all(x, out)); return out; }
    out.push(node);
    all(node.props?.children, out);
    return out;
  }
  function render() {
    cursor = 0; refCursor = 0;
    return all(module.exports.default());
  }
  return { render, changes, refreshes: () => refreshes, profile: () => profile, fail: () => { rejectSave = true; } };
}

const button = (tree, title) => tree.find(n => n.props?.title === title);
const radio = (tree, index) => tree.filter(n => n.props?.accessibilityRole === 'radio')[index];
const confirmed = tree => tree.some(n => n.props?.children === 'Налаштування збережено.');
const flush = () => new Promise(resolve => setImmediate(resolve));

test('humorous consent selects a draft; cancellation and selection never save automatically', async () => {
  const ui = setup('style');
  let tree = ui.render();
  assert.equal(button(tree, 'Оновити').props.disabled, true);
  radio(tree, 1).props.onPress();
  tree = ui.render();
  assert.equal(tree.find(n => n.type === 'Modal').props.visible, true);
  button(tree, 'Скасувати').props.onPress();
  tree = ui.render();
  assert.equal(button(tree, 'Оновити').props.disabled, true);
  assert.equal(ui.changes.length, 0);
  radio(tree, 1).props.onPress();
  button(ui.render(), 'Обрати гумористичний').props.onPress();
  tree = ui.render();
  assert.equal(radio(tree, 1).props.accessibilityState.selected, true);
  assert.equal(ui.profile().message_style, 'formal');
  assert.equal(ui.changes.length, 0);
  assert.equal(button(tree, 'Оновити').props.disabled, false);
  button(tree, 'Оновити').props.onPress();
  await flush();
  tree = ui.render();
  assert.deepEqual(ui.changes, [{ message_style: 'humorous' }]);
  assert.equal(ui.refreshes(), 1);
  assert.equal(button(tree, 'Оновити').props.disabled, true);
  assert.equal(confirmed(tree), true);
});

test('email preference saves only on update and confirms the saved change', async () => {
  const ui = setup('notifications');
  let tree = ui.render();
  assert.equal(button(tree, 'Оновити').props.disabled, true);
  tree.find(n => n.type === 'Switch').props.onValueChange(true);
  tree = ui.render();
  assert.equal(tree.find(n => n.type === 'Switch').props.value, true);
  assert.equal(ui.profile().email_reminders_enabled, false);
  assert.equal(ui.changes.length, 0);
  tree.find(n => n.type === 'Switch').props.onValueChange(false);
  tree = ui.render();
  assert.equal(button(tree, 'Оновити').props.disabled, true);
  tree.find(n => n.type === 'Switch').props.onValueChange(true);
  tree = ui.render();
  const save = button(tree, 'Оновити').props.onPress;
  save(); save();
  await flush();
  tree = ui.render();
  assert.deepEqual(ui.changes, [{ email_reminders_enabled: true }]);
  assert.equal(ui.refreshes(), 1);
  assert.equal(confirmed(tree), true);
  assert.equal(button(tree, 'Оновити').props.disabled, true);
});

test('failed preference update retains draft and does not show confirmation', async () => {
  const ui = setup('notifications');
  ui.fail();
  ui.render().find(n => n.type === 'Switch').props.onValueChange(true);
  button(ui.render(), 'Оновити').props.onPress();
  await flush();
  const tree = ui.render();
  assert.equal(confirmed(tree), false);
  assert.equal(tree.find(n => n.props?.accessibilityRole === 'alert').props.children, 'Save failed');
  assert.equal(button(tree, 'Оновити').props.disabled, false);
  assert.equal(ui.refreshes(), 0);
});
