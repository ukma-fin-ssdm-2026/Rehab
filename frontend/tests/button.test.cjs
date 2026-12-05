const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync(path.join(__dirname, '../src/components/ui/Button.tsx'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const theme = {
  colors: { primary: 'primary', surface: 'surface', danger: 'danger', text: 'text', onPrimary: 'onPrimary', buttonBorder: 'border' },
  gradients: { button: ['a', 'b'], outline: ['c', 'd'] },
  effects: { button: {} },
};
const createElement = (type, props) => ({ type, props });
const mocks = {
  'react/jsx-runtime': { jsx: createElement, jsxs: createElement },
  'react-native': {
    Pressable: 'Pressable', Text: 'Text', View: 'View', ActivityIndicator: 'ActivityIndicator',
    StyleSheet: { create: styles => styles, absoluteFill: {} },
  },
  './TapPressable': { Pressable: 'Pressable' },
  'expo-linear-gradient': { LinearGradient: 'LinearGradient' },
  '../../constants/visualTheme': { useVisualTheme: () => theme, createThemedStyles: build => () => build(theme) },
};
const exportsObject = {};
vm.runInNewContext(compiled, { exports: exportsObject, require: name => {
  assert.ok(Object.hasOwn(mocks, name), name);
  return mocks[name];
} });
const { Button } = exportsObject;
const render = props => Button({ title: 'Зберегти', onPress: () => {}, ...props });
const style = (button, pressed) => Object.assign({}, ...button.props.style({ pressed }).filter(Boolean));

test('enabled button responds to press and restores its appearance', () => {
  let count = 0;
  const button = render({ onPress: () => count++ });
  assert.equal(button.props.disabled, false);
  assert.equal(button.props.accessibilityRole, 'button');
  assert.equal(button.props.accessibilityState.busy, false);
  assert.equal(style(button, false).opacity, undefined);
  assert.equal(style(button, true).opacity, 0.72);
  assert.equal(style(button, true).transform[0].scale, 0.97);
  button.props.onPress();
  assert.equal(count, 1);
  assert.equal(style(button, false).transform, undefined);
});

test('disabled button does not receive pressed styling', () => {
  const button = render({ disabled: true });
  assert.equal(button.props.disabled, true);
  assert.equal(button.props.accessibilityState.disabled, true);
  assert.equal(button.props.accessibilityState.busy, false);
  assert.equal(style(button, true).opacity, 0.45);
  assert.equal(style(button, true).transform, undefined);
  assert.equal(button.props.children[1].props.children[0], false);
});

test('loading button is busy, unavailable and displays a separate indicator', () => {
  const button = render({ loading: true, disabled: true, variant: 'outline' });
  assert.equal(button.props.disabled, true);
  assert.equal(button.props.accessibilityState.busy, true);
  assert.equal(button.props.accessibilityState.disabled, true);
  assert.equal(style(button, true).opacity, 0.85);
  assert.equal(style(button, true).transform, undefined);
  const [indicator, text] = button.props.children[1].props.children;
  assert.equal(indicator.type, 'ActivityIndicator');
  assert.equal(indicator.props.color, theme.colors.danger);
  assert.equal(text.props.children, 'Зачекайте…');
});

test('outline button preserves its palette in the pressed state', () => {
  const button = render({ variant: 'outline' });
  assert.equal(style(button, true).backgroundColor, theme.colors.surface);
  assert.equal(style(button, true).borderColor, theme.colors.danger);
  assert.equal(style(button, true).transform[0].scale, 0.97);
});
