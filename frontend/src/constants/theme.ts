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

const palettes: Record<MessageStyle, VisualTheme> = {
  formal: theme,
  zen: {
    id: 'zen',
    colors: {
      background: '#1C1312', surface: '#30201D', primary: '#803D48',
      primaryDark: '#FFEDE4', accent: '#47302B', text: '#FFF3EA',
      muted: '#E0BDB0', border: '#825951', danger: '#FFADB4',
      dangerSurface: '#4A272C', highlight: '#FFC49F', buttonBorder: '#DC8B8C',
      hero: '#281916', heroMuted: '#FFDFCD', progressTrack: '#52332D',
      backdrop: 'rgba(17, 8, 7, 0.84)',
      onPrimary: '#FFF5EE', switchThumb: '#FFF5EE', detail: '#FFD0AF', soberSurface: '#CDD7A5', soberText: '#2D371D',
      navTint: '#FFC5AA', navActive: '#533531', navBorder: '#A26F67',
      icon: '#FFCCB1', iconBorder: '#A96A66',
      glow: '#985443', orbBorder: '#9C6860', orbShade: 'rgba(27,12,11,0.18)',
    },
    gradients: {
      card: ['#3D2925', '#291C19', '#34221E'],
      button: ['#883D4C', '#773843', '#813B48'],
      outline: ['#402924', '#2A1B19'],
      icon: ['#744647', '#4D2C2B'],
      orb: ['#A56555', '#FFC3A3', '#DD877E', '#6D423A'],
    },
    effects: {
      card: { boxShadow: 'inset 0 1px 0 rgba(255,181,156,0.20), 0 12px 28px rgba(9,4,3,0.30)' },
      button: { boxShadow: 'inset 0 1px 0 rgba(255,218,198,0.3), 0 5px 20px rgba(177,84,93,0.21)' },
      input: theme.effects.input,
      nav: { boxShadow: 'inset 0 1px 0 rgba(255,205,183,0.23), 0 0 12px rgba(234,143,125,0.18)' },
      icon: { boxShadow: 'inset 0 1px 0 rgba(255,225,207,0.21)' },
      orb: { boxShadow: '0 0 36px rgba(219,123,102,0.24)' },
    },
  },
  humorous: {
    id: 'humorous',
    colors: {
      background: '#FFF2DE', surface: '#FFF7F3', primary: '#90134B',
      primaryDark: '#40202D', accent: '#FFE0E9', text: '#2D1723',
      muted: '#67434F', border: '#AA6C81', danger: '#690B31',
      dangerSurface: '#F9C9D4', highlight: '#812450', buttonBorder: '#9F1D53',
      hero: '#FFF1C5', heroMuted: '#49243B', progressTrack: '#F4CEDB',
      backdrop: 'rgba(64,29,43,0.54)',
      onPrimary: '#FFFFFF', switchThumb: '#FFFFFF', detail: '#79264D', soberSurface: '#CAEDC7', soberText: '#244223',
      navTint: '#A31953', navActive: '#FBD1E0', navBorder: '#B75579',
      icon: '#9B1D56', iconBorder: '#BB6583',
      glow: '#FF92AE', orbBorder: '#CA537E', orbShade: 'rgba(255,249,231,0.07)',
    },
    gradients: {
      card: ['#FFF9F3', '#FFE9EC', '#FFF2D7'],
      button: ['#95114E', '#790E40', '#89124A'],
      outline: ['#FFE8EF', '#FFDDE7'],
      icon: ['#FFD9E7', '#FFDF9C'],
      orb: ['#DB507C', '#FFD44D', '#FFD44D', '#CF316F'],
    },
    effects: {
      card: { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.82), 0 5px 16px rgba(137,52,82,0.15)' },
      button: { boxShadow: 'inset 0 1px 0 rgba(255,212,231,0.45), 0 5px 14px rgba(167,44,88,0.24)' },
      input: { boxShadow: 'inset 0 2px 8px rgba(137,52,82,0.11)' },
      nav: { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.75), 0 0 8px rgba(209,59,120,0.16)' },
      icon: { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.78)' },
      orb: { boxShadow: '0 8px 26px rgba(211,88,95,0.21)' },
    },
  },
  strict: {
    id: 'strict',
    colors: {
      background: '#101113', surface: '#1D1E21', primary: '#891E29',
      primaryDark: '#F5F3F3', accent: '#323034', text: '#F4F0F0',
      muted: '#C9BFC1', border: '#717075', danger: '#FFA0A6',
      dangerSurface: '#51242B', highlight: '#FF858D', buttonBorder: '#E05B66',
      hero: '#16171A', heroMuted: '#E0D6D7', progressTrack: '#383237',
      backdrop: 'rgba(8, 8, 9, 0.86)',
      onPrimary: '#FFF2F1', switchThumb: '#FFF2F1', detail: '#FFC0C4', soberSurface: '#B0C8BC', soberText: '#202F28',
      navTint: '#FF969E', navActive: '#3B2326', navBorder: '#AD464F',
      icon: '#FFA4A8', iconBorder: '#A3464D',
      glow: '#AE242F', orbBorder: '#6C5155', orbShade: 'rgba(7,7,8,0.16)',
    },
    gradients: {
      card: ['#2A292D', '#191A1D', '#211F22'],
      button: ['#93212C', '#71151F', '#8C202A'],
      outline: ['#33262A', '#201D21'],
      icon: ['#48252A', '#2C2125'],
      orb: ['#747075', '#F34B59', '#AD303C', '#524C50'],
    },
    effects: {
      card: { boxShadow: 'inset 0 1px 0 rgba(221,215,218,0.14), 0 12px 28px rgba(0,0,0,0.34)' },
      button: { boxShadow: 'inset 0 1px 0 rgba(255,183,187,0.26), 0 5px 18px rgba(166,31,43,0.23)' },
      input: theme.effects.input,
      nav: { boxShadow: 'inset 0 1px 0 rgba(249,164,171,0.20), 0 0 10px rgba(193,41,57,0.23)' },
      icon: { boxShadow: 'inset 0 1px 0 rgba(236,177,183,0.18)' },
      orb: { boxShadow: '0 0 33px rgba(169,38,49,0.24)' },
    },
  },
};

export function getVisualTheme(style?: string | null): VisualTheme {
  return style && Object.hasOwn(palettes, style) ? palettes[style as MessageStyle] : theme;
}
