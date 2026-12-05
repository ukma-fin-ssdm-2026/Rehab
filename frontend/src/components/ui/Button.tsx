// Згенеровано Codex за даними Марії.
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Text, StyleSheet, View } from 'react-native';
import { Pressable } from './TapPressable';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';

export function Button({
  title, onPress, disabled = false, loading = false, variant = 'primary',
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'outline';
}) {
  const theme = useVisualTheme();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'outline' && styles.outline,
        disabled && !loading && styles.disabled,
        loading && styles.loading,
        pressed && !disabled && !loading && styles.pressed,
      ]}
    >
      <LinearGradient pointerEvents="none" colors={variant === 'outline' ? theme.gradients.outline : theme.gradients.button}
        start={{x:0,y:0}} end={{x:1,y:1}} style={styles.gradient} />
      <View style={styles.content}>
        {loading && <ActivityIndicator color={variant === 'outline' ? theme.colors.danger : theme.colors.onPrimary} />}
        <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>{loading ? 'Зачекайте…' : title}</Text>
      </View>
    </Pressable>
  );
}
const useStyles = createThemedStyles(theme => StyleSheet.create({
  gradient: { ...StyleSheet.absoluteFill, borderRadius: 25 },
  button: {
    ...theme.effects.button,
    backgroundColor: theme.colors.primary,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: theme.colors.buttonBorder,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  outline: { backgroundColor: theme.colors.surface, borderColor: theme.colors.danger },
  outlineText: { color: theme.colors.danger },
  disabled: { opacity: 0.45 },
  loading: { opacity: 0.85 },
  pressed: { opacity: 0.72, transform: [{ scale: 0.97 }] },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  text: { color: theme.colors.onPrimary, fontWeight: '500', fontSize: 16 },
}));
