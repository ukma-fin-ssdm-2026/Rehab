// Згенеровано Codex за даними Марії.
import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { BotanicalBackdrop } from './BotanicalBackdrop';
import { WinterTabBackdrop } from './WinterTabBackdrop';
import { useVisualTheme } from '../../constants/visualTheme';

type ScreenScrollViewProps = ScrollViewProps & {
  emphasizedBackdrop?: boolean;
  winterBackdrop?: boolean;
};

/** A shared visual layer only; scrolling and event props are forwarded intact. */
export function ScreenScrollView({
  children, style, contentContainerStyle, emphasizedBackdrop = false, winterBackdrop = false, ...props
}: ScreenScrollViewProps) {
  const theme = useVisualTheme();
  const showWinterBackdrop = winterBackdrop && theme.id === 'winter';

  const scrollView = (
    <ScrollView style={[{ backgroundColor: theme.colors.background }, style, showWinterBackdrop && styles.transparent]}
      contentContainerStyle={[styles.content, contentContainerStyle, showWinterBackdrop && styles.transparent]} {...props}>
      {!showWinterBackdrop && <BotanicalBackdrop emphasized={emphasizedBackdrop} />}
      {children}
    </ScrollView>
  );

  return showWinterBackdrop ? (
    <View style={styles.frame}>
      <WinterTabBackdrop />
      {scrollView}
    </View>
  ) : scrollView;
}

const styles = StyleSheet.create({
  frame: { flex: 1 },
  content: { flexGrow: 1, width: '100%', maxWidth: 1040, alignSelf: 'center' },
  transparent: { backgroundColor: 'transparent' },
});
