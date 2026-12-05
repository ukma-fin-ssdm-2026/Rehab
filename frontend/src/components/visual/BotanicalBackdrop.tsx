// Згенеровано Codex за даними Марії.
import { useId } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useVisualTheme } from '../../constants/visualTheme';
import { themeArt } from './themeArt';

/** Decorative local assets, excluded from input and accessibility. */
export function BotanicalBackdrop({ emphasized = false }: { emphasized?: boolean } = {}) {
  const glowId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const theme = useVisualTheme();
  const formal = theme.id === 'formal';

  return (
    <View pointerEvents="none" accessible={false} style={styles.backdrop}>
      {!formal && emphasized && (
        <View style={styles.illustration}>
          <Image source={themeArt[theme.id]} accessible={false} resizeMode="cover" style={styles.image} />
          <LinearGradient colors={['transparent', theme.colors.background]} style={StyleSheet.absoluteFill} />
        </View>
      )}
      <Svg width="100%" height="100%" aria-hidden={true}>
        <Defs>
          <RadialGradient id={glowId} cx="50%" cy="30%" rx="65%" ry="55%">
            <Stop offset="0" stopColor={theme.colors.glow} stopOpacity={formal ? 0.24 : 0.16} />
            <Stop offset="1" stopColor={theme.colors.background} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${glowId})`} />
      </Svg>
      {formal && (
        <>
          <Image source={require('../../../assets/visual/olive-branch.png')} accessible={false}
            resizeMode="contain" style={styles.leftLeaf} />
          <Image source={require('../../../assets/visual/olive-branch.png')} accessible={false}
            resizeMode="contain" style={styles.rightLeaf} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, height: 650, overflow: 'hidden' },
  illustration: { position: 'absolute', top: 0, left: 0, right: 0, height: 440, opacity: 0.2 },
  image: { width: '100%', height: '100%' },
  leftLeaf: { position: 'absolute', width: 210, height: 210, top: -115, left: -65,
    opacity: 0.58, transform: [{ rotate: '20deg' }] },
  rightLeaf: { position: 'absolute', width: 155, height: 260, right: -93, top: 180,
    opacity: 0.32, transform: [{ rotate: '-25deg' }] },
});
