// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { useRef, useState } from 'react';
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

  const [draft, setDraft] = useState<boolean | null>(null);
  const [success, setSuccess] = useState(false);
  const savingRef = useRef(false);
  const enabled = draft ?? profile?.email_reminders_enabled ?? false;
  const dirty = !!profile && enabled !== profile.email_reminders_enabled;

  async function save() {
    if (!profile || !dirty || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setError('');
    setSuccess(false);
    try {
      const updated = await updateProfilePreferences({ email_reminders_enabled: enabled });
      await refreshProfile(updated);
      setDraft(null);
      setSuccess(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Не вдалося зберегти налаштування.');
    } finally {
      savingRef.current = false;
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
        <Switch value={enabled} disabled={saving}
          accessibilityLabel="Дублювати щоденне нагадування на пошту"
          onValueChange={value => { setDraft(value); setSuccess(false); setError(''); }}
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
        {success && <Text accessibilityLiveRegion="polite" style={styles.text}>Налаштування збережено.</Text>}
        <Button title="Оновити" disabled={!dirty} loading={saving} onPress={() => { void save(); }} />
      </GlassCard>
    </ScrollView>
  );
}
