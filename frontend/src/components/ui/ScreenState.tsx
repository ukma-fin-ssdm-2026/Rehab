// Згенеровано Codex за даними Марії.
import { ActivityIndicator, Text, View, StyleSheet } from 'react-native';
import { Pressable } from './TapPressable';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';

type ScreenStateProps = {
  state: 'loading' | 'empty' | 'error';
  message?: string;
  onRetry?: () => void;
};

export function ScreenState({ state, message, onRetry }: ScreenStateProps) {
  const theme = useVisualTheme();
  const styles = useStyles();
  return (
    <View style={styles.container}>
      {state === 'loading' && <ActivityIndicator color={theme.colors.highlight} />}
      <Text style={styles.text}>
        {message ?? (state === 'loading' ? 'Завантаження…' :
          state === 'empty' ? 'Поки немає даних' : 'Не вдалося завантажити дані')}
      </Text>
      {state === 'error' && onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry}>
          <Text style={styles.retry}>Спробувати знову</Text>
        </Pressable>
      )}
    </View>
  );
}
const useStyles = createThemedStyles(theme => StyleSheet.create({
  container: { backgroundColor: theme.colors.background, alignItems: 'center', padding: 24, gap: 12 },
  text: { color: theme.colors.text, textAlign: 'center' },
  retry: { color: theme.colors.highlight, fontWeight: '500' },
}));
