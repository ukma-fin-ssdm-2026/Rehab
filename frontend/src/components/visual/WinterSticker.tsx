// Згенеровано Codex за даними Марії.
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useVisualTheme } from '../../constants/visualTheme';

const stickers = {
  snowman: require('../../../assets/visual/winter-snowman.png'),
  santa: require('../../../assets/visual/winter-santa.png'),
  stars: require('../../../assets/visual/winter-stars.png'),
  hat: require('../../../assets/visual/winter-hat.png'),
  cocoa: require('../../../assets/visual/winter-cocoa.png'),
};

export function WinterSticker({ name, style }: {
  name: keyof typeof stickers;
  style: StyleProp<ViewStyle>;
}) {
  const theme = useVisualTheme();
  if (theme.id !== 'winter') return null;

  return (
    <View pointerEvents="none" accessible={false} accessibilityElementsHidden aria-hidden={true}
      importantForAccessibility="no-hide-descendants" testID={`winter-sticker-${name}`} style={style}>
      <Image source={stickers[name]} accessible={false} resizeMode="contain" style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%' },
});
