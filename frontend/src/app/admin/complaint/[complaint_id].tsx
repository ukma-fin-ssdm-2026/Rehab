// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../../components/visual/ScreenScrollView';
import { GlassCard } from '../../../components/visual/GlassCard';
// AI-GENERATED START
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Modal, StyleSheet, Text, TextInput, View } from 'react-native';
import { Pressable } from '../../../components/ui/TapPressable';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { decideComplaint, fetchComplaint, type ComplaintDetail } from '../../../api/admin';
import { formatDate, reviewError, statusColors, STATUS_LABELS } from '../../../admin/labels';
import { ReviewContext } from '../../../admin/review';
import { Button } from '../../../components/ui/Button';
import { ScreenState } from '../../../components/ui/ScreenState';
import { theme } from '../../../constants/theme';

type Decision = 'approved' | 'rejected' | 'pending';
const titles = {approved: 'Схвалити скаргу', rejected: 'Відхилити скаргу', pending: 'Повернути до розгляду'};
const confirmations = {approved: 'Підтвердити схвалення', rejected: 'Підтвердити відхилення', pending: 'Підтвердити повернення'};
const notices = {approved: 'Скаргу схвалено', rejected: 'Скаргу відхилено', pending: 'Скаргу повернуто до розгляду'};

export default function AdminComplaintDetail() {
  const [comment, setComment] = useState('');
  const { setNotice } = useContext(ReviewContext);
  const sending = useRef(false);
  const params = useLocalSearchParams<{ complaint_id: string }>();
  const complaintId = Number(params.complaint_id);
  const [complaint, setComplaint] = useState<ComplaintDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<Decision | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!confirm || typeof document === 'undefined') return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !sending.current) {
        event.preventDefault();
        setConfirm(null);
      }
    };
    document.addEventListener('keydown', escape, true);
    return () => document.removeEventListener('keydown', escape, true);
  }, [confirm]);

  const load = useCallback(async () => {
    setError(null);
    try {
      setComplaint(await fetchComplaint(complaintId));
    } catch (e) {
      setError(reviewError(e, 'Не вдалося завантажити скаргу'));
    }
  }, [complaintId]);

  useFocusEffect(useCallback(() => {
    void load();
  }, [load]));

  const decide = async (decision: Decision) => {
    if (sending.current || !complaint) return;
    sending.current = true;
    setBusy(true);
    setError(null);
    try {
      await decideComplaint(complaintId, decision, comment, complaint.history.at(-1)?.id ?? 0);
      setConfirm(null);
      setNotice(notices[decision]);
      if (router.canGoBack()) router.back();
      else router.replace('/admin/complaints');
    } catch (e) {
      setError(reviewError(e, 'Не вдалося зберегти рішення'));
      setConfirm(null);
    } finally {
      sending.current = false;
      setBusy(false);
    }
  };

  if (!Number.isInteger(complaintId) || complaintId < 1) {
    return <ScreenState state="error" message="Некоректне посилання на скаргу" />;
  }
  if (!complaint && !error) return <ScreenState state="loading" />;
  if (!complaint) {
    return <ScreenState state="error" message={error ?? undefined} onRetry={() => { void load(); }} />;
  }

  const consequence = {
    approved: 'Це завершить зв’язок із ментором, але не заблокує акаунт.',
    rejected: complaint.relationship_active ? 'Скаргу буде закрито. Зв’язок із ментором залишиться активним.' : 'Скаргу буде закрито. Менторство вже завершено.',
    pending: 'Скаргу буде знову відкрито. Зв’язок із ментором не зміниться. Доступ до даних не поновиться.',
  };
  const last = complaint.history.at(-1);
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <GlassCard style={styles.card}>
        <Text style={{ color: statusColors[complaint.status], backgroundColor: '#292530', padding: 5, alignSelf: 'flex-start', borderRadius: 8 }}>
          {STATUS_LABELS[complaint.status]}
        </Text>
        <Text style={styles.meta}>Подано: {formatDate(complaint.created_at)}</Text>
        {complaint.reviewed_at && (
          <Text style={styles.meta}>Розглянуто: {formatDate(complaint.reviewed_at)}</Text>
        )}
        <Text style={styles.label}>Скаржник (підопічний)</Text>
        <Text selectable style={styles.text}>{complaint.reporter.nickname} · {complaint.reporter.email}</Text>
        <Text style={styles.label}>Ментор</Text>
        <Text selectable style={styles.text}>{complaint.reported.nickname} · {complaint.reported.email}</Text>
        <Text style={styles.label}>Причина</Text>
        <Text selectable style={styles.text}>{complaint.reason?.trim() || 'Причину не вказано'}</Text>
        <Text style={styles.label}>Менторство</Text>
        <Text style={styles.text}>Від {formatDate(complaint.relationship_started)} · {complaint.relationship_active ? 'Активне' : 'Завершене'}</Text>
        <Text style={styles.text}>Попередніх скарг на ментора: {complaint.previous_complaints}</Text>
        <Text style={styles.label}>Доданий коментар ментора</Text>
        {complaint.evidence ? (
          <View style={styles.evidence}>
            <Text selectable style={styles.text}>{complaint.evidence.text}</Text>
            {complaint.evidence.created_at && (
              <Text style={styles.meta}>{formatDate(complaint.evidence.created_at)}</Text>
            )}
          </View>
        ) : (
          <Text style={styles.meta}>Не додано</Text>
        )}
      </GlassCard>

      {error && <View><Text accessibilityRole="alert" style={styles.error}>{error}</Text>
        <Button variant="outline" title="Спробувати ще раз" onPress={() => void load()} /></View>}

      <GlassCard style={styles.card}>
        {complaint.status === 'pending' ? <>
          <Text style={styles.label}>Що станеться</Text>
          <Text style={styles.text}>Схвалити. {consequence.approved}</Text>
          <Text style={styles.text}>Відхилити. {consequence.rejected}</Text>
        </> : <>
          <Text style={styles.label}>Рішення</Text>
          {last && <Text style={styles.text}>{last.admin} · {formatDate(last.at)} · {last.comment || 'Без коментаря'}</Text>}
        </>}
        <Text style={styles.label}>Коментар адміна (необов’язково)</Text>
        <TextInput accessibilityLabel="Коментар адміна" multiline maxLength={500} editable={!busy}
          value={comment} onChangeText={setComment} style={[styles.text, styles.input]} />
        <Text style={styles.meta}>{comment.length}/500</Text>
        {complaint.status === 'pending' ? <>
          <Button title={titles.approved} onPress={() => setConfirm('approved')} />
          <Button title={titles.rejected} variant="outline" onPress={() => setConfirm('rejected')} />
        </> : <Button title={titles.pending} variant="outline" onPress={() => setConfirm('pending')} />}
      </GlassCard>
      <GlassCard style={styles.card}>
        <Text style={styles.label}>Історія рішень</Text>
        {!complaint.history.length && <Text style={styles.meta}>Рішень ще немає</Text>}
        {complaint.history.map(event => <Text key={event.id} style={styles.text}>
          {notices[event.action]} · {event.admin} · {formatDate(event.at)}{event.comment ? ` — ${event.comment}` : ''}
        </Text>)}
      </GlassCard>
      <Modal transparent visible={!!confirm} onRequestClose={() => { if (!sending.current) setConfirm(null); }}>
        {confirm && <View style={styles.overlay}>
          <Pressable accessible={false} disabled={busy} style={StyleSheet.absoluteFill} onPress={() => setConfirm(null)} />
          <View accessibilityViewIsModal style={[styles.card, styles.dialog]}>
            <Text accessibilityRole="header" style={styles.text}>{titles[confirm]}?</Text>
            <Text style={styles.text}>{consequence[confirm]}</Text>
            <Button title={confirmations[confirm]} loading={busy} onPress={() => void decide(confirm)} />
            <Button title="Скасувати" variant="outline" disabled={busy} onPress={() => setConfirm(null)} />
          </View>
        </View>}
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, minHeight: 48, padding: 8 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', alignItems: 'center', padding: 16 },
  dialog: { width: '100%', maxWidth: 480, gap: 12 },
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 16, gap: 12, backgroundColor: theme.colors.background, flexGrow: 1 },
  card: { ...theme.effects.card,
    backgroundColor: theme.colors.surface, borderColor: theme.colors.border,
    borderWidth: 1, borderRadius: 14, padding: 14, gap: 6,
  },
  pending: { color: theme.colors.danger, fontWeight: '500' },
  meta: { color: theme.colors.muted },
  label: { color: theme.colors.muted, fontWeight: '500', marginTop: 8 },
  text: { color: theme.colors.text, fontSize: 16 },
  evidence: { backgroundColor: theme.colors.accent, borderRadius: 10, padding: 10, gap: 4 },
  error: { color: theme.colors.danger },
  actions: { gap: 12 },
  cancel: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: theme.colors.text, fontWeight: '500', fontSize: 16 },
});
// AI-GENERATED END
