// Згенеровано Codex за даними Марії.
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { LotusMark } from './LotusMark';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';
import { themeArt } from './themeArt';

/** Illustration around the existing total; the ring is decorative, not goal progress. */
export function JourneyOrb({ total }: { total: number }) {
  const theme = useVisualTheme();
  const styles = useStyles();
  return <View style={styles.frame}>
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox="0 0 320 320" aria-hidden={true}>
      <Defs>
        <LinearGradient id="rehab-orb-rim" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={theme.gradients.orb[0]} />
          <Stop offset="0.48" stopColor={theme.gradients.orb[1]} />
          <Stop offset="0.75" stopColor={theme.gradients.orb[2]} />
          <Stop offset="1" stopColor={theme.gradients.orb[3]} />
        </LinearGradient>
      </Defs>
      <Circle cx="160" cy="160" r="154" fill="none" stroke="url(#rehab-orb-rim)" strokeWidth="2" />
    </Svg>
    <ImageBackground source={themeArt[theme.id]}
      style={[styles.landscape, theme.id !== 'formal' && styles.illustratedLandscape]} imageStyle={styles.image} accessible={false}>
      <View style={styles.shade} />
      <LotusMark size={42} />
      <Text style={styles.label}>Усього тверезих днів</Text>
      <Text style={styles.number}>{total}</Text>
      <Text style={styles.caption}>Твій прогрес має значення</Text>
    </ImageBackground>
  </View>;
}

const useStyles = createThemedStyles(theme => StyleSheet.create({
  frame: { width: '100%', maxWidth: 280, aspectRatio: 1, alignSelf: 'center',
    padding: 15, marginVertical: 4, borderRadius: 999,
    ...theme.effects.orb },
  landscape: { flex: 1, borderRadius: 999, overflow: 'hidden', justifyContent: 'center',
    alignItems: 'center', gap: 7, backgroundColor: theme.colors.surface,
    borderWidth: 1, borderColor: theme.colors.orbBorder },
  illustratedLandscape: { paddingBottom: 70, gap: 4 },
  image: { width: '100%', height: '100%', borderRadius: 999 },
  shade: { ...StyleSheet.absoluteFill, backgroundColor: theme.colors.orbShade },
  label: { color: theme.colors.heroMuted, fontSize: 13, textAlign: 'center' },
  number: { fontSize: 68, lineHeight: 78, fontWeight: '300', color: theme.colors.text },
  caption: { color: theme.colors.heroMuted, fontSize: 12, textAlign: 'center', paddingHorizontal: 12 },
}));
