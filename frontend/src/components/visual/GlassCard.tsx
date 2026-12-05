// Згенеровано Codex за даними Марії.
import { LinearGradient } from 'expo-linear-gradient';
import { Image, View, StyleSheet, type ViewProps } from 'react-native';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';
import { themeArt } from './themeArt';

/** One native view, preserving the caller's layout and accessibility props. */
export function GlassCard({ style, children, illustrated = false, ...props }: ViewProps & { illustrated?: boolean }) {
  const theme = useVisualTheme();
  const styles = useStyles();
  return <LinearGradient colors={theme.gradients.card} start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }} style={[styles.glass, style]} {...props}>
    {illustrated && <View pointerEvents="none" accessible={false} style={[styles.art, theme.id !== 'formal' && styles.subtleArt]}>
      <Image source={themeArt[theme.id]}
        accessible={false} resizeMode="cover" style={{width:'100%',height:'100%'}} />
    </View>}
    {children}
  </LinearGradient>;
}

const useStyles = createThemedStyles(theme => StyleSheet.create({
  glass: {
    borderWidth: 1, borderColor: theme.colors.border, borderRadius: 24,
    ...theme.effects.card, overflow: 'hidden',
  },
  subtleArt: { opacity: 0.14 },
  art: { position: 'absolute', bottom: 0, right: 0, width: '65%', height: '100%', opacity: 0.22 },
}));
