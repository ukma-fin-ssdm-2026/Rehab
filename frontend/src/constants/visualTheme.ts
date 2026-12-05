// Згенеровано Codex за даними Марії.
import { getVisualTheme, type VisualTheme } from './theme';
import { useProfile } from '../profile/ProfileProvider';

export function useVisualTheme(): VisualTheme {
  const { profile } = useProfile();
  return getVisualTheme(profile?.message_style);
}

/** Build each style sheet once per palette, shared by its consumers. */
export function createThemedStyles<T>(createStyles: (theme: VisualTheme) => T) {
  const cache = new WeakMap<VisualTheme, T>();
  return function useThemedStyles() {
    const theme = useVisualTheme();
    if (cache.has(theme)) return cache.get(theme) as T;
    const styles = createStyles(theme);
    cache.set(theme, styles);
    return styles;
  };
}
