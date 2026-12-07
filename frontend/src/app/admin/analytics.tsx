import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
// AI-GENERATED START
import { useCallback, useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import {
  fetchOverview, fetchTriggerDistribution,
  type AdminOverview, type TriggerCategory, type TriggerDistribution,
} from '../../api/admin';
import { reviewError } from '../../admin/labels';
import { ReviewContext } from '../../admin/review';
import { ScreenState } from '../../components/ui/ScreenState';
import { theme } from '../../constants/theme';

function shortDate(date: string) { return date.split('-').reverse().join('.'); }

const LABELS: Record<TriggerCategory, string> = {
  stress: 'Стрес', holiday: 'Свято', social: 'Соціальний тиск', other: 'Інше',
};
const COLORS: Record<TriggerCategory, string> = {
  stress: '#ACB866', holiday: '#C4A6D8', social: '#7FAE9D', other: '#D7A3B4',
};

export default function AdminAnalytics() {
  const { setPending } = useContext(ReviewContext);
  const [data, setData] = useState<TriggerDistribution | null>(null);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [counts, chart] = await Promise.all([fetchOverview(), fetchTriggerDistribution()]);
      setOverview(counts);
      setPending(counts.pending_complaints);
      setData(chart);
    } catch (e) {
      setError(reviewError(e, 'Не вдалося завантажити дані'));
    }
  }, [setPending]);

  useFocusEffect(useCallback(() => {
    void load();
  }, [load]));

  if ((!data || !overview) && !error) return <ScreenState state="loading" />;
  if (!data || !overview) {
    return <ScreenState state="error" message={error ?? undefined} onRetry={() => { void load(); }} />;
  }

  const maxCount = Math.max(...data.categories.map((category) => category.count), 1);
  const counters = [
    { label: 'Реєстрацій за 30 днів', value: overview.registrations_last_30_days },
    { label: 'Активних менторів', value: overview.active_mentors },
    { label: 'Активних зв\'язків', value: overview.active_relationships },
    { label: 'Скарг на розгляді', value: overview.pending_complaints },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.counters}>
        {counters.map((c) => (
          <GlassCard key={c.label} style={styles.counter}>
            <Text style={styles.counterValue}>{c.value}</Text>
            <Text style={styles.counterLabel}>{c.label}</Text>
          </GlassCard>
        ))}
      </View>
      <Text style={styles.note}>Станом на {shortDate(overview.current_date)} (Київ). Без персональних даних.</Text>
      {data.total > 0 && <Text style={styles.total}>Записів із відомим тригером: {data.total}</Text>}
      {data.total === 0 ? (
        <ScreenState state="empty" message="За останні 30 днів даних про тригери немає." />
      ) : (
      <>
      <Text style={styles.title}>Тригери зривів, {shortDate(data.period_start)} — {shortDate(data.period_end)}</Text>
      <View style={styles.chart} accessibilityLabel="Горизонтальна діаграма тригерів за останні 30 днів">
        {data.categories.map((category) => (
          <View key={category.category} style={styles.row}>
            <View style={styles.rowHeading}>
              <Text style={styles.rowText}>{LABELS[category.category]}</Text>
              <Text style={styles.rowValue}>{category.count} ({category.percentage}%)</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.bar, { width: `${(category.count / maxCount) * 100}%`, backgroundColor: COLORS[category.category] }]} />
            </View>
          </View>
        ))}
      </View>
      </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 760, alignSelf: 'center', backgroundColor: theme.colors.background, alignItems: 'center', padding: 16, gap: 14 },
  link: { alignSelf: 'flex-start', color: theme.colors.highlight, fontWeight: '500', fontSize: 16 },
  counters: { alignSelf: 'stretch', flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  counter: { ...theme.effects.card,
    flexGrow: 1, flexBasis: '45%', backgroundColor: theme.colors.surface, borderColor: theme.colors.border,
    borderWidth: 1, borderRadius: 14, padding: 12, gap: 4,
  },
  counterValue: { color: theme.colors.text, fontSize: 24, fontWeight: '500' },
  counterLabel: { color: theme.colors.muted },
  title: { color: theme.colors.text, fontWeight: '500', fontSize: 16, textAlign: 'center' },
  note: { color: theme.colors.muted, textAlign: 'center' },
  total: { alignSelf: 'stretch', color: theme.colors.text, fontWeight: '600', fontSize: 16 },
  chart: { alignSelf: 'stretch', gap: 14 },
  row: { gap: 6 },
  rowHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  rowText: { color: theme.colors.text, flexShrink: 1 },
  rowValue: { color: theme.colors.text, fontWeight: '500' },
  track: { height: 12, borderRadius: 6, overflow: 'hidden', backgroundColor: theme.colors.accent },
  bar: { height: '100%', borderRadius: 6 },
});
// AI-GENERATED END
