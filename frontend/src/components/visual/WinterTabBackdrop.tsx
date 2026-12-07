// Згенеровано Codex за даними Марії.
import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import { WinterSnow } from './WinterSnow';

const spruce = require('../../../assets/visual/winter-spruce.png');

export function WinterTabBackdrop() {
  const { height } = useWindowDimensions();

  return (
    <View pointerEvents="none" accessible={false} accessibilityElementsHidden aria-hidden={true}
      importantForAccessibility="no-hide-descendants" testID="winter-tab-backdrop"
      style={styles.backdrop}>
      <LinearGradient colors={['#162730', '#0C1624', '#121B28']}
        locations={[0, 0.44, 1]} style={StyleSheet.absoluteFill} />
      <Image accessible={false} source={spruce} resizeMode="contain" style={styles.upperSpruce} />
      <Image accessible={false} source={spruce} resizeMode="contain" style={styles.lowerSpruce} />
      <WinterSnow height={height} subtle />
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  upperSpruce: {
    position: 'absolute', top: -25, right: -30, width: 180, height: 123,
    opacity: 0.42, transform: [{ rotate: '16deg' }],
  },
  lowerSpruce: {
    position: 'absolute', bottom: -21, left: -39, width: 200, height: 136,
    opacity: 0.31, transform: [{ rotate: '177deg' }],
  },
});
