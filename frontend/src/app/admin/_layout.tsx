// Згенеровано Codex за даними Марії.
// AI-GENERATED START
import { theme } from '../../constants/theme';
import { router, Stack, usePathname } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';

export default function AdminLayout() {
  const pathname = usePathname();
  const tabs = [
    { href: '/admin/complaints', label: 'Потрібна дія' },
    { href: '/admin/analytics', label: 'Графіки' },
  ] as const;
  return (
    <View style={{ flex: 1 }}>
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
        <Stack.Screen name="complaints" options={{ title: 'Потрібна дія' }} />
        <Stack.Screen name="complaint/[complaint_id]" options={{ title: 'Скарга' }} />
        <Stack.Screen name="analytics" options={{ title: 'Графіки' }} />
        <Stack.Screen name="users" options={{ headerShown: false }} />
      </Stack>
      {tabs.some(tab => tab.href === pathname) && (
        <SafeAreaView edges={['bottom']} style={styles.tabs}>
          {tabs.map(tab => (
            <Pressable key={tab.href} onPress={() => router.replace(tab.href)} accessibilityRole="tab" accessibilityState={{ selected: pathname === tab.href }}
                style={[styles.tab, pathname === tab.href && styles.active]}>
                <Text style={{ color: theme.colors.text }}>{tab.label}</Text>
            </Pressable>
          ))}
        </SafeAreaView>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', backgroundColor: theme.colors.surface },
  tab: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  active: { borderBottomWidth: 3, borderColor: theme.colors.highlight },
  backButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
// AI-GENERATED END
