// Згенеровано Codex за даними Марії.
import type { MessageStyle } from '../profile/types';

/** Nocturnal botanical glass system used by the formal style. */
export const theme = {
  id: 'formal' as MessageStyle,
  colors: {
    background: '#0B0A10', surface: '#1B1723', primary: '#624675',
    primaryDark: '#F8F3F8', accent: '#30233D', text: '#F8F3F8',
    muted: '#C4B9C9', border: '#514259', danger: '#F3B1C6',
    dangerSurface: '#38212D', highlight: '#C4D56C', buttonBorder: '#B58BCD',
    hero: '#191422', heroMuted: '#D2C8D7', progressTrack: '#342C3E',
    backdrop: 'rgba(6, 5, 10, 0.84)',
    onPrimary: '#F8F3F8', switchThumb: '#C4D56C', detail: '#D9B8ED', soberSurface: '#A8E2CB', soberText: '#163A2E',
    navTint: '#DFB5FF', navActive: '#3B2949', navBorder: '#765389',
    icon: '#D9B4EC', iconBorder: '#695075',
    glow: '#745084', orbBorder: 'rgba(210,182,230,0.3)', orbShade: 'rgba(8,6,16,0.35)',
  },
  gradients: {
    card: ['#302637', '#18141F', '#292030'] as readonly [string, string, string],
    button: ['#79558E', '#593C70', '#705082'] as readonly [string, string, string],
    outline: ['#292030', '#17131D'] as readonly [string, string],
    icon: ['#493451', '#291F34'] as readonly [string, string],
    orb: ['#77588C', '#C4D56C', '#88944C', '#58416D'] as readonly [string, string, string, string],
  },
  effects: {
    card: { boxShadow: 'inset 0 1px 0 rgba(236,203,255,0.22), 0 12px 32px rgba(0,0,0,0.24)' },
    button: { boxShadow: 'inset 0 1px 0 rgba(255,225,255,0.3), 0 5px 22px rgba(155,92,190,0.2)' },
    input: { boxShadow: 'inset 0 2px 9px rgba(0,0,0,0.24)' },
    nav: { boxShadow: 'inset 0 1px 0 rgba(244,214,255,0.25), 0 0 14px rgba(178,117,223,0.28)' },
    icon: { boxShadow: 'inset 0 1px 0 rgba(245,220,255,0.15)' },
    orb: { boxShadow: '0 0 38px rgba(130,85,157,0.18), 0 0 22px rgba(170,190,89,0.07)' },
  },
};

export type VisualTheme = typeof theme;

type AlternateStyle = Exclude<MessageStyle, 'formal' | 'winter'>;
type ThemeColumn = 0 | 1 | 2;
type ThemeAlternatives<T> = { [K in keyof T]: readonly [T[K], T[K], T[K]] };

// Columns are ordered as zen, humorous and strict.

const alternateColors: ThemeAlternatives<VisualTheme['colors']> = {
  background: ['#1C1312', '#FFF2DE', '#101113'],
  surface: ['#30201D', '#FFF7F3', '#1D1E21'],
  primary: ['#803D48', '#90134B', '#891E29'],
  primaryDark: ['#FFEDE4', '#40202D', '#F5F3F3'],
  accent: ['#47302B', '#FFE0E9', '#323034'],
  text: ['#FFF3EA', '#2D1723', '#F4F0F0'],
  muted: ['#E0BDB0', '#67434F', '#C9BFC1'],
  border: ['#825951', '#AA6C81', '#717075'],
  danger: ['#FFADB4', '#690B31', '#FFA0A6'],
  dangerSurface: ['#4A272C', '#F9C9D4', '#51242B'],
  highlight: ['#FFC49F', '#812450', '#FF858D'],
  buttonBorder: ['#DC8B8C', '#9F1D53', '#E05B66'],
  hero: ['#281916', '#FFF1C5', '#16171A'],
  heroMuted: ['#FFDFCD', '#49243B', '#E0D6D7'],
  progressTrack: ['#52332D', '#F4CEDB', '#383237'],
  backdrop: ['rgba(17, 8, 7, 0.84)', 'rgba(64,29,43,0.54)', 'rgba(8, 8, 9, 0.86)'],
  onPrimary: ['#FFF5EE', '#FFFFFF', '#FFF2F1'],
  switchThumb: ['#FFF5EE', '#FFFFFF', '#FFF2F1'],
  detail: ['#FFD0AF', '#79264D', '#FFC0C4'],
  soberSurface: ['#CDD7A5', '#CAEDC7', '#B0C8BC'],
  soberText: ['#2D371D', '#244223', '#202F28'],
  navTint: ['#FFC5AA', '#A31953', '#FF969E'],
  navActive: ['#533531', '#FBD1E0', '#3B2326'],
  navBorder: ['#A26F67', '#B75579', '#AD464F'],
  icon: ['#FFCCB1', '#9B1D56', '#FFA4A8'],
  iconBorder: ['#A96A66', '#BB6583', '#A3464D'],
  glow: ['#985443', '#FF92AE', '#AE242F'],
  orbBorder: ['#9C6860', '#CA537E', '#6C5155'],
  orbShade: ['rgba(27,12,11,0.18)', 'rgba(255,249,231,0.07)', 'rgba(7,7,8,0.16)'],
};

const alternateGradients: ThemeAlternatives<VisualTheme['gradients']> = {
  card: [['#3D2925', '#291C19', '#34221E'], ['#FFF9F3', '#FFE9EC', '#FFF2D7'], ['#2A292D', '#191A1D', '#211F22']],
  button: [['#883D4C', '#773843', '#813B48'], ['#95114E', '#790E40', '#89124A'], ['#93212C', '#71151F', '#8C202A']],
  outline: [['#402924', '#2A1B19'], ['#FFE8EF', '#FFDDE7'], ['#33262A', '#201D21']],
  icon: [['#744647', '#4D2C2B'], ['#FFD9E7', '#FFDF9C'], ['#48252A', '#2C2125']],
  orb: [['#A56555', '#FFC3A3', '#DD877E', '#6D423A'], ['#DB507C', '#FFD44D', '#FFD44D', '#CF316F'], ['#747075', '#F34B59', '#AD303C', '#524C50']],
};

const alternateEffects: ThemeAlternatives<VisualTheme['effects']> = {
  card: [
    { boxShadow: 'inset 0 1px 0 rgba(255,181,156,0.20), 0 12px 28px rgba(9,4,3,0.30)' },
    { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.82), 0 5px 16px rgba(137,52,82,0.15)' },
    { boxShadow: 'inset 0 1px 0 rgba(221,215,218,0.14), 0 12px 28px rgba(0,0,0,0.34)' },
  ],
  button: [
    { boxShadow: 'inset 0 1px 0 rgba(255,218,198,0.3), 0 5px 20px rgba(177,84,93,0.21)' },
    { boxShadow: 'inset 0 1px 0 rgba(255,212,231,0.45), 0 5px 14px rgba(167,44,88,0.24)' },
    { boxShadow: 'inset 0 1px 0 rgba(255,183,187,0.26), 0 5px 18px rgba(166,31,43,0.23)' },
  ],
  input: [
    theme.effects.input,
    { boxShadow: 'inset 0 2px 8px rgba(137,52,82,0.11)' },
    theme.effects.input,
  ],
  nav: [
    { boxShadow: 'inset 0 1px 0 rgba(255,205,183,0.23), 0 0 12px rgba(234,143,125,0.18)' },
    { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.75), 0 0 8px rgba(209,59,120,0.16)' },
    { boxShadow: 'inset 0 1px 0 rgba(249,164,171,0.20), 0 0 10px rgba(193,41,57,0.23)' },
  ],
  icon: [
    { boxShadow: 'inset 0 1px 0 rgba(255,225,207,0.21)' },
    { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.78)' },
    { boxShadow: 'inset 0 1px 0 rgba(236,177,183,0.18)' },
  ],
  orb: [
    { boxShadow: '0 0 36px rgba(219,123,102,0.24)' },
    { boxShadow: '0 8px 26px rgba(211,88,95,0.21)' },
    { boxShadow: '0 0 33px rgba(169,38,49,0.24)' },
  ],
};

function selectThemeValues<T>(rows: ThemeAlternatives<T>, column: ThemeColumn): T {
  const entries = Object.entries<readonly unknown[]>(rows);
  return Object.fromEntries(entries.map(([token, values]) => [token, values[column]])) as T;
}

function createAlternateTheme(id: AlternateStyle, column: ThemeColumn): VisualTheme {
  return {
    id,
    colors: selectThemeValues(alternateColors, column),
    gradients: selectThemeValues(alternateGradients, column),
    effects: selectThemeValues(alternateEffects, column),
  };
}

const winterTheme: VisualTheme = {
  id: 'winter',
  colors: {
    background: '#0C1624', surface: '#1D2028', primary: '#941F32',
    primaryDark: '#FFF2DC', accent: '#382C32', text: '#FFF2DC',
    muted: '#DDCFC2', border: '#836863', danger: '#FFB0AF',
    dangerSurface: '#4F2730', highlight: '#F7D289', buttonBorder: '#F0A185',
    hero: '#111C2A', heroMuted: '#EBDCCA', progressTrack: '#41353B',
    backdrop: 'rgba(8, 13, 23, 0.86)',
    onPrimary: '#FFF6E8', switchThumb: '#FFF2DC', detail: '#F4D0A1',
    soberSurface: '#BADACB', soberText: '#1E392F',
    navTint: '#FFB6A0', navActive: '#4A292F', navBorder: '#BD7B69',
    icon: '#F6C47B', iconBorder: '#B48265',
    glow: '#A75947', orbBorder: '#B98868', orbShade: 'rgba(10, 17, 30, 0.24)',
  },
  gradients: {
    card: ['#30282E', '#1C2029', '#242631'],
    button: ['#9A2635', '#6F1B28', '#8B2534'],
    outline: ['#392B32', '#22242E'],
    icon: ['#593134', '#342932'],
    orb: ['#F0BD75', '#FF6F68', '#C33A4B', '#BD8859'],
  },
  effects: {
    ...theme.effects,
    card: { boxShadow: 'inset 0 1px 0 rgba(255,215,174,0.30), 0 12px 32px rgba(0,0,0,0.30)' },
    button: { boxShadow: 'inset 0 1px 0 rgba(255,220,198,0.32), 0 5px 20px rgba(182,42,54,0.30)' },
    nav: { boxShadow: 'inset 0 1px 0 rgba(255,199,153,0.25), 0 0 14px rgba(222,91,66,0.28)' },
    icon: { boxShadow: 'inset 0 1px 0 rgba(255,216,177,0.25)' },
    orb: { boxShadow: '0 0 38px rgba(241,101,74,0.33)' },
  },
};

const palettes: Record<MessageStyle, VisualTheme> = {
  formal: theme,
  zen: createAlternateTheme('zen', 0),
  humorous: createAlternateTheme('humorous', 1),
  strict: createAlternateTheme('strict', 2),
  winter: winterTheme,
};

export function getVisualTheme(style?: string | null): VisualTheme {
  return style && Object.hasOwn(palettes, style) ? palettes[style as MessageStyle] : theme;
}
