// Згенеровано Codex за даними Марії.
import { ScrollView, type ScrollViewProps } from 'react-native';
import { BotanicalBackdrop } from './BotanicalBackdrop';
import { useVisualTheme } from '../../constants/visualTheme';

/** A shared visual layer only; scrolling and event props are forwarded intact. */
export function ScreenScrollView({ children, style, contentContainerStyle, emphasizedBackdrop = false, ...props }: ScrollViewProps & { emphasizedBackdrop?: boolean }) {
  const theme = useVisualTheme();
  return <ScrollView style={[{ backgroundColor: theme.colors.background }, style]}
    contentContainerStyle={[{ flexGrow: 1, width: '100%', maxWidth: 1040, alignSelf: 'center' }, contentContainerStyle]} {...props}>
    <BotanicalBackdrop emphasized={emphasizedBackdrop} />
    {children}
  </ScrollView>;
}
