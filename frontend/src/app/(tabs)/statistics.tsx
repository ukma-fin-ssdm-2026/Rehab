// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { WinterSticker } from '../../components/visual/WinterSticker';
import { useProfile } from '../../profile/ProfileProvider';
import { useMessageText } from '../../messages/useMessageText';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { useProgressStatistics } from '../../progress/useProgressStatistics';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';

type Period = 'all' | 'week' | 'month' | 'year';

const periods: { label: string; value: Period }[] = [
  { label: 'Тиждень', value: 'week' },
  { label: 'Місяць', value: 'month' },
  { label: 'Рік', value: 'year' },
  { label: 'Увесь час', value: 'all' },
];

export default function StatisticsScreen() {
  const theme = useVisualTheme();
  const styles = useStyles();
  const {profile}=useProfile();
  const messageText=useMessageText();
  const [period, setPeriod] = useState<Period>('week');
  const { data, loading, error, reload: loadStatistics } = useProgressStatistics(period);

  const maxDays = Math.max(
    data?.sober_days ?? 0,
    data?.relapse_days ?? 0,
    1,
  );

  return (
    <ScrollView winterBackdrop contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>ТВОЯ ДИНАМІКА</Text>
      <Text style={styles.title}>Статистика</Text>
      <Text style={styles.subtitle}>
        {profile && profile.message_style!=='formal' ? messageText('home.motivation',profile.message_style).body : 'Подивись на свій шлях за обраний період.'}
      </Text>

      <View style={styles.periods}>
        {periods.map((item) => {
          const active = period === item.value;
          return (
            <Pressable
              key={item.value}
              onPress={() => setPeriod(item.value)}
              style={[styles.periodButton, active && styles.periodActive]}
            >
              <Text
                style={[styles.periodText, active && styles.periodTextActive]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.muted}>Дні без записів від початку відстеження враховуються як тверезі.</Text>

      {loading && (
        <View style={styles.message}>
          <ActivityIndicator size="large" color={theme.colors.highlight} />
          <Text style={styles.muted}>Завантаження статистики...</Text>
        </View>
      )}

      {error ? (
        <GlassCard style={styles.errorBox}>
          <Text style={styles.errorTitle}>Не вдалося завантажити дані</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={loadStatistics}>
            <Text style={styles.retry}>Спробувати ще раз</Text>
          </Pressable>
        </GlassCard>
      ) : null}

      {data && !loading && !error && (
        <>
          <GlassCard style={styles.summary}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{data.sober_days}</Text>
              <Text style={styles.summaryLabel}>Тверезих днів</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryNumber, styles.relapseNumber]}>
                {data.relapse_days}
              </Text>
              <Text style={styles.summaryLabel}>Днів зі зривом</Text>
            </View>
          </GlassCard>

          <GlassCard style={styles.card}>
            <View style={theme.id === 'winter' && styles.chartHeading}>
              <Text style={[styles.cardTitle, theme.id === 'winter' && styles.chartHeadingText]}>
                Порівняння днів
              </Text>
              <WinterSticker name="stars" style={styles.chartStars} />
            </View>
            <Text style={styles.muted}>
              Дані за період: {data.period_start} — {data.period_end}
            </Text>

            <View style={styles.chart}>
              <View style={styles.barGroup}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.bar,
                      styles.soberBar,
                      {
                        height: `${(data.sober_days / maxDays) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barValue}>{data.sober_days}</Text>
                <Text style={styles.barLabel}>Тверезі</Text>
              </View>

              <View style={styles.barGroup}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.bar,
                      styles.relapseBar,
                      {
                        height: `${(data.relapse_days / maxDays) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barValue}>{data.relapse_days}</Text>
                <Text style={styles.barLabel}>Зриви</Text>
              </View>
            </View>
          </GlassCard>

          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>Серії тверезості за весь час</Text>
            <View style={styles.streakRow}>
              <Text style={styles.streakLabel}>Поточна серія</Text>
              <Text style={styles.streakValue}>{data.current_streak} дн.</Text>
            </View>
            <View style={styles.streakRow}>
              <Text style={styles.streakLabel}>Найдовша серія</Text>
              <Text style={styles.streakValue}>{data.longest_streak} дн.</Text>
            </View>
          </GlassCard>
        </>
      )}
    </ScrollView>
  );
}

const useStyles = createThemedStyles(theme => StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 22,
    paddingTop: 32,
    gap: 18,
    backgroundColor: theme.colors.background,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1.5,
    color: theme.colors.highlight,
  },
  title: {
    fontSize: 30,
    fontWeight: '400',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.muted,
    marginTop: -10,
  },
  periods: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    padding: 5,
    borderRadius: 15,
    backgroundColor: theme.colors.accent,
  },
  periodButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 11,
  },
  periodActive: {
    backgroundColor: theme.colors.surface,
  },
  periodText: {
    fontSize: 13,
    color: theme.colors.muted,
    fontWeight: '500',
  },
  periodTextActive: {
    color: theme.colors.text,
    fontWeight: '400',
  },
  summary: { ...theme.effects.card,
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 20,
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    gap: 6,
  },
  summaryNumber: {
    fontSize: 34,
    fontWeight: '400',
    color: theme.colors.highlight,
  },
  relapseNumber: {
    color: theme.colors.danger,
  },
  summaryLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  separator: {
    width: 1,
    height: 50,
    backgroundColor: theme.colors.border,
    marginHorizontal: 14,
  },
  card: { ...theme.effects.card,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 20,
    padding: 19,
    gap: 14,
  },
  chartHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  chartHeadingText: { flexShrink: 1 },
  chartStars: { width: 44, height: 36 },
  cardTitle: {
    fontSize: 18,
    fontWeight: '400',
    color: theme.colors.text,
  },
  muted: {
    fontSize: 13,
    color: theme.colors.muted,
    lineHeight: 19,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    gap: 30,
    paddingTop: 10,
  },
  barGroup: {
    alignItems: 'center',
    width: 85,
    gap: 7,
  },
  barTrack: {
    height: 150,
    width: 42,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    minHeight: 0,
    borderRadius: 12,
  },
  soberBar: {
    backgroundColor: theme.colors.highlight,
  },
  relapseBar: {
    backgroundColor: theme.colors.danger,
  },
  barValue: {
    fontWeight: '400',
    color: theme.colors.text,
  },
  barLabel: {
    fontSize: 12,
    color: theme.colors.muted,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  streakLabel: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  streakValue: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '400',
  },
  message: {
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  errorBox: { ...theme.effects.card,
    backgroundColor: theme.colors.dangerSurface,
    borderRadius: 15,
    padding: 16,
    gap: 10,
  },
  errorTitle: {
    color: theme.colors.danger,
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: 14,
  },
  retry: {
    color: theme.colors.text,
    fontWeight: '500',
  },
}));

// Використання ШІ: ШІ підготував початковий перемикач періодів і порівняльні стовпчики за вимогами Марії.
