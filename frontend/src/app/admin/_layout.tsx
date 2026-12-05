// Згенеровано Codex за даними Марії.
// AI-GENERATED START
import { theme } from '../../constants/theme';
import { Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';

export default function AdminLayout() {
  return (
    <Stack screenOptions={({ navigation }) => ({
      headerShown: true,
      headerStyle: { backgroundColor: theme.colors.background },
      headerTintColor: theme.colors.text,
      contentStyle: { backgroundColor: theme.colors.background },
      ...(Platform.OS === 'ios' ? {} : {
        headerBackVisible: false,
        headerLeft: ({ canGoBack }) => canGoBack ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Назад"
            onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name={Platform.OS === 'android' ? 'arrow-back' : 'chevron-back'}
              size={24} color={theme.colors.text} />
          </Pressable>
        ) : null,
      }),
    })}>
      <Stack.Screen name="complaints" options={{ title: 'Скарги' }} />
      <Stack.Screen name="complaint/[complaint_id]" options={{ title: 'Скарга' }} />
      <Stack.Screen name="analytics" options={{ title: 'Статистика' }} />
      <Stack.Screen name="users" options={{ headerShown: false }} />
    </Stack>
  );
}
const styles = StyleSheet.create({
  backButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
// AI-GENERATED END
