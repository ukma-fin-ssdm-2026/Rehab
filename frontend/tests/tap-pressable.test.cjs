// Згенеровано Codex за даними Марії.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const vm = require('node:vm');

function loadTapPressable(playTapSound) {
  const file = path.join(__dirname, '../src/components/ui/TapPressable.tsx');
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const module = { exports: {} };
  const imports = {
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) },
    'react-native': { Pressable: 'native-pressable' },
    '../../audio/tapSound': { playTapSound },
  };
  vm.runInNewContext(code, {
    exports: module.exports,
    require(name) {
      assert.ok(Object.hasOwn(imports, name), name);
      return imports[name];
    },
  });
  return module.exports.Pressable;
}

test('an enabled tap sounds exactly once before forwarding the original event', () => {
  const calls = [];
  const Pressable = loadTapPressable(() => calls.push('tap'));
  const event = {};
  const style = ({ pressed }) => pressed ? 'pressed' : 'idle';
  const ref = { current: null };
  const view = Pressable({
    onPress: received => calls.push(received),
    accessibilityRole: 'button',
    children: 'Готово',
    ref,
    style,
  });

  assert.equal(view.type, 'native-pressable');
  assert.equal(view.props.style, style);
  assert.equal(view.props.ref, ref);
  assert.equal(view.props.children, 'Готово');
  assert.equal(view.props.accessibilityRole, 'button');
  assert.equal(view.props.android_disableSound, true);
  view.props.onPress(event);
  assert.deepEqual(calls, ['tap', event]);
});

test('disabled and accessibility-disabled controls stay silent', () => {
  const Pressable = loadTapPressable(() => assert.fail('unexpected tap sound'));
  const onPress = () => {};
  for (const unavailable of [{ disabled: true }, { accessibilityState: { disabled: true } }]) {
    const view = Pressable({ ...unavailable, onPress });
    assert.equal(view.props.onPress, onPress);
  }
});

test('a decorative pressable adds no handler and plays no audio', () => {
  const Pressable = loadTapPressable(() => assert.fail('unexpected tap sound'));
  const view = Pressable({ children: 'Декор' });
  assert.equal(view.props.onPress, undefined);
});
