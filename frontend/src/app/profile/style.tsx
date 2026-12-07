// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { useRef, useState } from 'react';
import { Modal, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { updateProfilePreferences } from '../../api/profile';
import { Button } from '../../components/ui/Button';
import { ScreenState } from '../../components/ui/ScreenState';
import { useVisualTheme } from '../../constants/visualTheme';
import { useProfile } from '../../profile/ProfileProvider';
import { useProfileStyles } from '../../profile/styles';
import type { MessageStyle } from '../../profile/types';

const choices: { key: MessageStyle; title: string; detail: string }[] = [
  { key: 'formal', title: 'Формальний', detail: 'Спокійно та конкретно.' },
  { key: 'humorous', title: 'Гумористичний', detail: 'Зухвалий гумор і ненормативна лексика. Лише за твоєю згодою.' },
  { key: 'zen', title: 'Дзен', detail: 'Спокій і цитати східної філософії українською.' },
  { key: 'strict', title: 'Суворий', detail: 'Різко й вимогливо, наче сувора мама. Без мату.' },
  { key: 'winter', title: 'Новорічний', detail: 'Засніжена ніч, теплі вогні та лагідні зимові фрази.' },
];

export default function MessageStyleScreen() {
  const styles = useProfileStyles();
  const theme = useVisualTheme();
  const { profile, loading, error: loadError, refreshProfile } = useProfile();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState(false);

  const [draft, setDraft] = useState<MessageStyle | null>(null);
  const [success, setSuccess] = useState(false);
  const savingRef = useRef(false);
  const selected = draft ?? profile?.message_style ?? 'formal';
  const dirty = !!profile && selected !== profile.message_style;

  function choose(value: MessageStyle) {
    setDraft(value);
    setSuccess(false);
    setError('');
  }

  async function save() {
    if (!profile || !dirty || savingRef.current || warning) return;
    savingRef.current = true;
    setSaving(true);
    setError('');
    setSuccess(false);
    try {
      const updated = await updateProfilePreferences({ message_style: selected });
      await refreshProfile(updated);
      setDraft(null);
      setSuccess(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Не вдалося змінити стиль.');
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
      <Text style={styles.title}>Стиль повідомлень</Text>
      <Text style={styles.subtitle}>
        Стиль змінює автоматичні фрази, але не чужі особисті коментарі.
      </Text>
      <GlassCard style={styles.card}>
        {choices.map(item => (
          <Pressable key={item.key} accessibilityRole="radio"
            accessibilityState={{ selected: selected === item.key, disabled: saving }}
            disabled={saving} onPress={() => { if (item.key==='humorous' && selected!=='humorous' && profile.message_style!=='humorous') setWarning(true); else choose(item.key); }}
            style={{ borderWidth: 1, borderColor: selected === item.key
              ? theme.colors.buttonBorder : theme.colors.border, padding: 14, borderRadius: 12 }}>
            <Text style={styles.field}>{item.title} {selected === item.key ? '✓' : ''}</Text>
            <Text style={styles.muted}>{item.detail}</Text>
          </Pressable>
        ))}
        {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        {success && <Text accessibilityLiveRegion="polite" style={styles.text}>Налаштування збережено.</Text>}
        <Button title="Оновити" disabled={!dirty || warning} loading={saving} onPress={() => { void save(); }} />
      </GlassCard>
      <Modal visible={warning} transparent animationType="fade" onRequestClose={()=>setWarning(false)}>
        <View style={{flex:1,backgroundColor:theme.colors.backdrop,justifyContent:'center',padding:24}}>
          <GlassCard accessibilityViewIsModal style={[styles.card,{backgroundColor:theme.colors.background}]}>
            <Text style={styles.title}>Ненормативна лексика</Text>
            <Text style={styles.subtitle}>Гумористичний стиль містить матюки й грубі жарти в автоматичних текстах застосунку та поштових нагадуваннях. Обирай його, лише якщо тобі комфортний такий тон.</Text>
            <Button title="Обрати гумористичний" onPress={()=>{setWarning(false);choose('humorous');}} />
            <Button title="Скасувати" onPress={()=>setWarning(false)} />
          </GlassCard>
        </View>
      </Modal>
    </ScrollView>
  );
}
