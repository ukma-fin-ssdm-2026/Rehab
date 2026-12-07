// Згенеровано Codex за даними Марії.
const assert = require('node:assert/strict');
const test = require('node:test');
const { getVisualTheme, theme } = require('../src/constants/theme.ts');

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(part => Number.parseInt(part, 16) / 255);
  const [red, green, blue] = channels.map(value =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function assertContrast(text, background, description, minimum = 4.5) {
  const values = [luminance(text), luminance(background)].sort((a, b) => a - b);
  const ratio = (values[1] + 0.05) / (values[0] + 0.05);
  assert.ok(ratio >= minimum, `${description}: ${ratio.toFixed(2)} < ${minimum}`);
}

test('the formal style keeps its original palette and serves as the fallback', () => {
  assert.equal(getVisualTheme('formal'), theme);
  for (const value of [undefined, null, '', 'obsolete', '__proto__', 'constructor']) {
    assert.equal(getVisualTheme(value), theme);
  }
  assert.equal(theme.colors.background, '#0B0A10');
  assert.equal(theme.colors.surface, '#1B1723');
  assert.equal(theme.colors.highlight, '#C4D56C');
  assert.deepEqual(theme.gradients.button, ['#79558E', '#593C70', '#705082']);
});

test('all profile style values choose distinct palettes', () => {
  const styles = ['formal', 'zen', 'humorous', 'strict', 'winter'];
  assert.deepEqual(styles.map(style => getVisualTheme(style).id), styles);
  for (const key of ['background', 'surface', 'primary', 'highlight', 'icon']) {
    const values = styles.map(style => getVisualTheme(style).colors[key]);
    assert.equal(new Set(values).size, styles.length, key);
  }
});

test('the new palettes keep text and controls legible', () => {
  for (const style of ['zen', 'humorous', 'strict', 'winter']) {
    const { colors, gradients } = getVisualTheme(style);
    for (const background of [colors.background, colors.surface, colors.accent, ...gradients.card]) {
      for (const token of ['text', 'muted', 'highlight', 'danger']) {
        assertContrast(colors[token], background, `${style} ${token} on ${background}`);
      }
    }
    for (const background of [colors.primary, ...gradients.button]) {
      assertContrast(colors.onPrimary, background, `${style} primary button`);
    }
    for (const background of gradients.outline) {
      assertContrast(colors.danger, background, `${style} outline button`);
    }
    assertContrast(colors.soberText, colors.soberSurface, `${style} sober calendar day`);
    assertContrast(colors.danger, colors.dangerSurface, `${style} relapse calendar day`);
    assertContrast(colors.switchThumb, colors.primary, `${style} switch on`, 3);
    assertContrast(colors.switchThumb, colors.border, `${style} switch off`, 3);
    assertContrast(colors.highlight, colors.progressTrack, `${style} progress`, 3);
    assertContrast(colors.icon, gradients.icon[0], `${style} icon badge`, 3);
  }
});


function rgb(hex) {
  return hex.slice(1).match(/../g).map(part => Number.parseInt(part, 16));
}

function composite(color, background, opacity) {
  const base = rgb(background);
  return '#' + rgb(color).map((channel, index) =>
    Math.round(channel * opacity + base[index] * (1 - opacity)).toString(16).padStart(2, '0')).join('');
}

test('the new palettes preserve button contrast during the shared press feedback', () => {
  for (const style of ['zen', 'humorous', 'strict', 'winter']) {
    const { colors, gradients } = getVisualTheme(style);
    for (const surface of [colors.background, colors.surface, ...gradients.card]) {
      for (const [label, foreground, stops] of [
        ['primary', colors.onPrimary, gradients.button],
        ['outline', colors.danger, gradients.outline],
      ]) {
        for (const stop of stops) {
          assertContrast(composite(foreground, surface, 0.72), composite(stop, surface, 0.72),
            `${style} pressed ${label} on ${surface}`);
        }
      }
    }
  }
});
