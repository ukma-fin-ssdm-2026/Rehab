// Згенеровано Codex за даними Марії.
import { BotanicalBackdrop } from '../../components/visual/BotanicalBackdrop';
// AI-GENERATED START
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { fetchComplaints, type AdminComplaint, type ComplaintFilter } from '../../api/admin';
import { formatDate, reviewError, statusColors, STATUS_LABELS } from '../../admin/labels';
import { ReviewContext } from '../../admin/review';
import { useAuth } from '../../auth/AuthProvider';
import { Button } from '../../components/ui/Button';
import { ScreenState } from '../../components/ui/ScreenState';
import { theme } from '../../constants/theme';

const FILTERS: { value: ComplaintFilter; label: string }[] = [
  { value: 'pending', label: 'Відкриті' },
  { value: 'approved', label: 'Схвалені' },
  { value: 'rejected', label: 'Відхилені' },
  { value: 'all', label: 'Усі' },
];

export default function AdminComplaints() {
  const { signOut } = useAuth();
  const { status } = useLocalSearchParams<{status?: string}>();
  const filter = FILTERS.find(f => f.value === status)?.value ?? 'pending';
  const { pending, setPending, notice, setNotice } = useContext(ReviewContext);
  const [counts, setCounts] = useState<Record<ComplaintFilter, number> | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const loaded = useRef(0);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [notice, setNotice]);
  const [items, setItems] = useState<AdminComplaint[] | null>(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  // Відповідь для попереднього фільтра не повинна перезаписати новий список.
  const request = useRef(0);

  const load = useCallback(async (status: ComplaintFilter) => {
    const id = ++request.current;
    setError(null);
    try {
      const page = await fetchComplaints(status);
      const rows = [...page.items];
      while (rows.length < Math.min(loaded.current, page.total) && id === request.current) {
        const next = await fetchComplaints(status, rows.length);
        if (!next.items.length) break;
        rows.push(...next.items);
      }
      if (id !== request.current) return;
      setPending(page.counts.pending);
      setCounts(page.counts);
      loaded.current = rows.length;
      setItems(rows);
      setTotal(page.total);
    } catch (e) {
      if (id !== request.current) return;
      setError(reviewError(e, 'Не вдалося завантажити скарги'));
    }
  }, [setPending]);

  useFocusEffect(useCallback(() => {
    void load(filter);
    return () => { request.current++; };
  }, [load, filter]));

  const choose = (value: ComplaintFilter) => {
    if (value === filter) return;
    setItems(null);
    loaded.current = 0;
    router.setParams({ status: value });
  };

  const loadMore = async () => {
    if (!items || loadingMore || items.length >= total) return;
    const id = request.current;
    setLoadingMore(true);
    try {
      const page = await fetchComplaints(filter, items.length);
      if (id === request.current) {
        loaded.current = items.length + page.items.length;
        setItems((prev) => [...(prev ?? []), ...page.items]);
        setTotal(page.total);
        setCounts(page.counts);
        setPending(page.counts.pending);
      }
    } catch (e) {
      if (id !== request.current) return;
      setError(reviewError(e, 'Не вдалося завантажити скарги'));
    } finally {
      setLoadingMore(false);
    }
  };

  const header = (
    <View style={styles.header}>
      <Text style={[styles.heading, !!pending && styles.pending]}>Відкритих скарг: {pending ?? '…'}</Text>
      {!!notice && <Text accessibilityRole="alert" style={styles.party}>{notice}</Text>}
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.value}
            accessibilityRole="button"
            accessibilityState={{ selected: f.value === filter }}
            onPress={() => choose(f.value)}
            style={[styles.chip, f.value === filter && styles.chipActive]}
          >
            <Text style={[styles.chipText, f.value === filter && styles.chipTextActive]}>{f.label} · {counts?.[f.value] ?? '…'}</Text>
          </Pressable>
        ))}
      </View>
      {error && items && <View><Text style={styles.error}>{error}</Text>
        <Button title="Спробувати ще раз" variant="outline" onPress={() => void load(filter)} /></View>}
    </View>
  );

  let body = null;
  if (!items && !error) body = <View accessibilityLabel="Завантаження скарг" style={styles.header}>
    {[0, 1, 2].map(key => <View key={key} style={[styles.card, {height: 100}]} />)}
  </View>;
  else if (!items) {
    body = <ScreenState state="error" message={error ?? undefined} onRetry={() => { void load(filter); }} />;
  }

  return (
    <FlatList style={{ width: '100%', maxWidth: 760, alignSelf: 'center' }}
      contentContainerStyle={styles.list}
      data={items ?? []}
      keyExtractor={(c) => String(c.complaint_id)}
      ListHeaderComponent={<><View pointerEvents="none" style={[StyleSheet.absoluteFill, {zIndex: -1}]}><BotanicalBackdrop /></View>{header}{body}</>}
      ListEmptyComponent={items ? <ScreenState state="empty" message={{ pending: 'Відкритих скарг немає — усе розглянуто 🎉', approved: 'Схвалених скарг ще немає', rejected: 'Відхилених скарг ще немає', all: 'Скарг ще немає' }[filter]} /> : null}
      renderItem={({ item }) => (
        <Pressable accessibilityRole="link" accessibilityLabel={`Скарга №${item.complaint_id}. ${STATUS_LABELS[item.status]}. ${item.reason || 'Причину не вказано'}`}
          onFocus={() => setFocused(item.complaint_id)} onBlur={() => setFocused(null)}
          onPress={() => router.push(`/admin/complaint/${item.complaint_id}`)}
          style={[styles.card, focused === item.complaint_id && { borderColor: theme.colors.highlight }]}>
          <Text style={[styles.badge, {color: statusColors[item.status]}]}>{STATUS_LABELS[item.status]}</Text>
          <Text style={styles.meta}>Подано: {formatDate(item.created_at)}</Text>
          {item.reviewed_at && <Text style={styles.meta}>Розглянуто: {formatDate(item.reviewed_at)}</Text>}
          <Text style={styles.reason} numberOfLines={3}>Причина: {item.reason?.trim() || 'Причину не вказано'}</Text>
          <Text numberOfLines={2} style={styles.party}>Скаржник (підопічний): {item.reporter.nickname} · {item.reporter.email}</Text>
          <Text numberOfLines={2} style={styles.party}>Ментор: {item.reported.nickname} · {item.reported.email}</Text>
          {item.status !== 'pending' && <Text style={styles.meta}>{item.status === 'approved' ? 'Зв’язок із ментором завершено' : 'Рішення не змінило зв’язок'}</Text>}
          <Text style={styles.link}>{item.status === 'pending' ? 'Розглянути →' : 'Переглянути рішення →'}</Text>
        </Pressable>
      )}
      ListFooterComponent={
        <View style={styles.footer}>
          {items && items.length < total && (
            <Button title="Показати ще" loading={loadingMore} onPress={() => { void loadMore(); }} />
          )}
          <Pressable accessibilityRole="button" style={styles.logout} onPress={() => { void signOut().catch(() => {}); }}><Text style={styles.meta}>Вийти</Text></Pressable>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12, backgroundColor: theme.colors.background, flexGrow: 1 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#292530', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  logout: { minHeight: 44, alignSelf: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  heading: { color: theme.colors.text, fontSize: 22, fontWeight: '600' },
  header: { gap: 12 },
  link: { color: theme.colors.highlight, fontWeight: '500', fontSize: 16 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1, borderColor: theme.colors.border, borderRadius: 999,
    paddingHorizontal: 14, minHeight: 44, justifyContent: 'center', backgroundColor: theme.colors.surface,
  },
  chipActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.buttonBorder },
  chipText: { color: theme.colors.text, fontWeight: '500' },
  chipTextActive: { color: theme.colors.text },
  error: { color: theme.colors.danger },
  card: { ...theme.effects.card,
    backgroundColor: theme.colors.surface, borderColor: theme.colors.border,
    borderWidth: 1, borderRadius: 14, padding: 14, gap: 6,
  },
  pending: { color: theme.colors.danger, fontWeight: '500' },
  meta: { color: theme.colors.muted, fontWeight: '500' },
  party: { color: theme.colors.text },
  reason: { color: theme.colors.text, fontStyle: 'italic' },
  footer: { gap: 12, marginTop: 8 },
});
// AI-GENERATED END
