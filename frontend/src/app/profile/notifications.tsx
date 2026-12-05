// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { useState } from 'react';
import { Platform, Switch, Text } from 'react-native';
import { playTapSound } from '../../audio/tapSound';
import { updateProfilePreferences } from '../../api/profile';
import { Button } from '../../components/ui/Button';
import { ScreenState } from '../../components/ui/ScreenState';
import { useVisualTheme } from '../../constants/visualTheme';
import { useProfile } from '../../profile/ProfileProvider';
import { useProfileStyles } from '../../profile/styles';

export default function NotificationSettingsScreen() {
  const styles = useProfileStyles();
  const theme = useVisualTheme();
  const { profile, loading, error: loadError, refreshProfile } = useProfile();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function change(enabled: boolean) {
    if (!profile || saving) return;
    setSaving(true);
    setError('');
    try {
      await updateProfilePreferences({ email_reminders_enabled: enabled });
      await refreshProfile();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Не вдалося зберегти налаштування.');
    } finally {
      setSaving(false);
    }
  }

  if (!profile && loading) return <ScreenState state="loading" />;
  if (!profile) return <ScreenState state="error" message={loadError ?? undefined}
    onRetry={() => { void refreshProfile(); }} />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Сповіщення та пошта</Text>
      <GlassCard style={styles.card}>
        <Text style={styles.field}>Дублювати щоденне нагадування на пошту</Text>
        <Switch value={profile.email_reminders_enabled} disabled={saving}
          accessibilityLabel="Дублювати щоденне нагадування на пошту"
          onValueChange={value => { void change(value); }}
          onPointerDown={Platform.OS === 'web' && !saving ? playTapSound : undefined}
          onTouchStart={Platform.OS === 'ios' && !saving ? playTapSound : undefined}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor={theme.colors.switchThumb}
          {...(Platform.OS === 'web' && theme.id !== 'formal'
            ? { activeThumbColor: theme.colors.switchThumb } : {})} />
        <Text style={styles.muted}>Адреса: {profile.email}</Text>
        <Text style={styles.text}>
          Повідомлення в Rehab залишаються незалежно від цього перемикача.
          На пошту надходитимуть лише копії щоденних нагадувань, не повідомлення
          про зрив чи коментарі підтримки.
        </Text>
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        <Button title="Оновити" disabled={saving} onPress={() => { void refreshProfile(); }} />
      </GlassCard>
    </ScrollView>
  );
}
