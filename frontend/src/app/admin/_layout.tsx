// Згенеровано Codex за даними Марії.
// AI-GENERATED START
import { useState } from 'react';
import { ReviewContext } from '../../admin/review';
import { theme } from '../../constants/theme';
import { router, Stack, usePathname } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';

export default function AdminLayout() {
  const [pending, setPending] = useState<number | null>(null);
  const [notice, setNotice] = useState('');
  const pathname = usePathname();
  const tabs = [
    { href: '/admin/complaints', label: 'Скарги' },
    { href: '/admin/analytics', label: 'Аналітика' },
  ] as const;
  return (
    <ReviewContext.Provider value={{ pending, setPending, notice, setNotice }}>
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: theme.colors.background },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.background },
        headerBackVisible: false,
        headerLeft: () => pathname.startsWith('/admin/complaint/') ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Назад"
            onPress={() => router.canGoBack() ? router.back() : router.replace('/admin/complaints')}
            style={styles.backButton}><Text style={{color: theme.colors.text}}>‹ Назад</Text></Pressable>
        ) : null,
      }}>
        <Stack.Screen name="complaints" options={{ title: 'Скарги' }} />
        <Stack.Screen name="complaint/[complaint_id]" options={{ title: 'Скарга' }} />
        <Stack.Screen name="analytics" options={{ title: 'Аналітика' }} />
        <Stack.Screen name="users" options={{ headerShown: false }} />
      </Stack>
      {tabs.some(tab => tab.href === pathname) && (
        <SafeAreaView edges={['bottom']} style={styles.tabs}>
          {tabs.map(tab => (
            <Pressable key={tab.href} onPress={() => router.replace(tab.href)} accessibilityRole="tab" accessibilityState={{ selected: pathname === tab.href }}
                style={[styles.tab, pathname === tab.href && styles.active]}>
                <Text style={{ color: theme.colors.text }}>{tab.label}</Text>
                {tab.href === '/admin/complaints' && !!pending && <Text style={styles.badge}>{pending}</Text>}
            </Pressable>
          ))}
        </SafeAreaView>
      )}
    </View>
    </ReviewContext.Provider>
  );
}
const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', backgroundColor: theme.colors.surface },
  badge: { color: theme.colors.text, backgroundColor: theme.colors.primary, borderRadius: 12, paddingHorizontal: 8 },
  tab: { flexDirection: 'row', gap: 5, flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  active: { borderBottomWidth: 3, borderColor: theme.colors.highlight },
  backButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
// AI-GENERATED END
