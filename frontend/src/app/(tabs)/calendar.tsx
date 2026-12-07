// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { WinterSticker } from '../../components/visual/WinterSticker';
import { useProfile } from '../../profile/ProfileProvider';
import { relapseLabel } from '../../messages/catalog';

import { useCallback, useState } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { getMyAccount } from '../../api/auth';
import { listEntries, type CalendarEntry } from '../../api/calendar';
import { canEdit, dayStatus, kyivDate, shiftedMonth, triggers } from '../../calendar/rules';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getMonthDays(year: number, month: number): (string | null)[] {
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const days: (string | null)[] = Array(offset).fill(null);

  for (let day = 1; day <= count; day++) {
    days.push(formatDate(new Date(year, month, day)));
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

export default function CalendarScreen() {
  const theme = useVisualTheme();
  const styles = useStyles();
  const {profile}=useProfile();
  const relapseName=relapseLabel(profile?.message_style ?? 'formal');
  const [today, setToday] = useState(kyivDate());
  const [monthDate, setMonthDate] = useState(
    () => new Date(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1, 1),
  );
  const [entries, setEntries] = useState<CalendarEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [trackingStart, setTrackingStart] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(today);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const monthStart = formatDate(new Date(year, month, 1));
  const monthEnd = formatDate(new Date(year, month + 1, 0));
  const monthDays = getMonthDays(year, month);

  const [attempt, setAttempt] = useState(0);
  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true); setError(null); setEntries([]); setTrackingStart(null); setTotal(0);
    Promise.all([listEntries(monthStart, monthEnd), getMyAccount()]).then(([result, account]) => {
      if (active) {
        setEntries(result.items); setTotal(result.total); setTrackingStart(account.tracking_start_date);
        setToday(account.current_date);
      }
    }).catch(err => {
      if (active) setError(err instanceof Error ? err.message : 'Не вдалося завантажити календар');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
    // attempt changes only when the user explicitly retries loading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthStart, monthEnd, attempt]));

  const entryByDate = new Map(entries.map(entry => [entry.date, entry]));
  const selectedEntry = entryByDate.get(selectedDate);
  const available = !loading && !error && trackingStart !== null;
  const mayCreate = available && selectedDate >= trackingStart! && selectedDate <= today
    && canEdit(selectedDate);
  function getDayStatus(date: string) {
    return available ? dayStatus(date, entryByDate.get(date), trackingStart, today) : 'empty';
  }

  function changeMonth(offset: number) {
    const next = shiftedMonth(year, month, offset);
    setMonthDate(next.value);
    setSelectedDate(next.selectedDate);
  }

  return (
    <ScrollView winterBackdrop contentContainerStyle={styles.container}>
      <View style={theme.id === 'winter' && styles.winterHeader}>
        <View style={theme.id === 'winter' && styles.winterHeaderCopy}>
          <Text style={styles.title}>Календар</Text>
          <Text style={styles.subtitle}>
            Відстежуй свій прогрес день за днем
          </Text>
        </View>
        <WinterSticker name="snowman" style={styles.snowman} />
      </View>

      <View style={styles.monthHeader}>
        <Pressable
          accessibilityLabel="Попередній місяць"
          style={styles.monthButton}
          onPress={() => changeMonth(-1)}
        >
          <Text style={styles.arrow}>‹</Text>
        </Pressable>

        <Text style={styles.monthTitle}>
          {monthDate.toLocaleDateString('uk-UA', {
            month: 'long',
            year: 'numeric',
          })}
        </Text>

        <Pressable
          accessibilityLabel="Наступний місяць"
          style={styles.monthButton}
          onPress={() => changeMonth(1)}
        >
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      </View>

      <View style={styles.calendar}>
        <View style={styles.weekRow}>
          {weekdays.map((day) => (
            <View key={day} style={styles.dayCell}>
              <Text style={styles.weekday}>{day}</Text>
            </View>
          ))}
        </View>

        <View style={styles.daysGrid}>
          {monthDays.map((date, index) => {
            if (!date) {
              return <View key={`empty-${index}`} style={styles.dayCell} />;
            }

            const status = getDayStatus(date);
            const isToday = date === today;
            const isSelected = status !== 'empty' && date === selectedDate;

            return (
              <View key={date} style={styles.dayCell}>
                <Pressable
                  accessibilityLabel={`${date}, ${
                    status === 'relapse'
                      ? 'зрив'
                      : status === 'sober'
                        ? 'тверезий день'
                        : 'недоступна дата'
                  }`}
                  disabled={status === 'empty'}
                  accessibilityState={{ disabled: status === 'empty' }}
                  onPress={() => setSelectedDate(date)}
                  style={[
                    styles.dayButton,
                    status === 'empty' && styles.inactiveDay,
                    status === 'sober' && styles.soberDay,
                    status === 'relapse' && styles.relapseDay,
                    isToday && styles.today,
                    isSelected && styles.selectedDay,
                    isSelected && status === 'sober' && styles.selectedSoberDay,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayNumber,
                      status !== 'empty' && styles.markedDayText,
                      isSelected && styles.selectedDayText,
                      status === 'sober' && styles.soberDayText,
                    ]}
                  >
                    {Number(date.slice(-2))}
                  </Text>
                  {isToday && <View style={styles.todayDot} />}
                </Pressable>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.soberDay]} />
          <Text style={styles.legendText}>Тверезість</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.relapseDay]} />
          <Text style={styles.legendText}>{relapseName}</Text>
        </View>
      </View>

      {mayCreate && <GlassCard style={styles.card}>
        <Text style={styles.cardTitle}>Обраний день</Text>
        <Text style={styles.selectedDate}>{selectedDate}</Text>

        {(() => {
          const status = getDayStatus(selectedDate);

          if (selectedEntry) {
            return (
              <>
                <Text style={styles.statusText}>
                  Статус: {status === 'relapse' ? relapseName : 'Тверезість'}
                </Text>
                <Text style={styles.secondary}>
                  Тригер: {triggers.find(item => item.value === selectedEntry.trigger_category)?.label ?? 'Не вказано'}
                </Text>
              </>
            );
          }

          if (status === 'sober') {
            return (
              <Text style={styles.statusText}>
                Статус: Тверезість
              </Text>
            );
          }

          return null;
        })()}
        {selectedEntry ? <Pressable style={styles.retryButton} onPress={() => router.push({
          pathname: '/entry/[record_id]', params: { record_id: selectedEntry.record_id },
        })}><Text style={styles.retryText}>Відкрити запис</Text></Pressable>
          : mayCreate ? <Pressable style={styles.retryButton} onPress={() => router.push({
            pathname: '/add-entry', params: { date: selectedDate },
          })}><Text style={styles.retryText}>Додати запис на цей день</Text></Pressable>
          : <Text style={styles.secondary}>Запис можна додати лише від {trackingStart} до {today}.</Text>}
      </GlassCard>}

      {available && <GlassCard style={styles.summary}>
        <Text style={styles.summaryTitle}>Записи за місяць</Text>
        <Text style={styles.summaryNumber}>{total}</Text>
      </GlassCard>}

      {loading && (
        <View style={styles.message}>
          <ActivityIndicator size="large" color={theme.colors.highlight} />
          <Text style={styles.secondary}>Завантаження записів...</Text>
        </View>
      )}

      {error && (
        <GlassCard style={styles.errorBox}>
          <Text style={styles.errorTitle}>Не вдалося завантажити записи</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            style={styles.retryButton}
            onPress={() => setAttempt(value => value + 1)}
          >
            <Text style={styles.retryText}>Спробувати ще раз</Text>
          </Pressable>
        </GlassCard>
      )}
    </ScrollView>
  );
}

const useStyles = createThemedStyles(theme => StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    padding: 20,
    paddingTop: 48,
    paddingBottom: 36,
  },
  winterHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  winterHeaderCopy: { flex: 1 },
  snowman: { width: 70, height: 72, marginTop: -9, marginRight: 2 },
  title: {
    fontSize: 28,
    fontWeight: '500',
    color: theme.colors.text,
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
    color: theme.colors.muted,
    fontSize: 15,
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  monthTitle: {
    color: theme.colors.text,
    fontSize: 19,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  monthButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    color: theme.colors.highlight,
    fontSize: 30,
    lineHeight: 34,
  },
  calendar: { ...theme.effects.card,
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekday: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: '500',
  },
  dayButton: {
    width: '86%',
    height: '86%',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    position: 'relative',
  },
  dayNumber: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  soberDay: {
    backgroundColor: theme.colors.soberSurface,
  },
  soberDayText: {
    color: theme.colors.soberText,
  },
  relapseDay: {
    backgroundColor: theme.colors.dangerSurface,
  },
  markedDayText: {
    fontWeight: '500',
  },
  today: {
    borderColor: theme.colors.buttonBorder,
    borderWidth: 2,
  },
  selectedDay: {
    borderColor: theme.colors.primaryDark,
    borderWidth: 2,
  },
  selectedSoberDay: {
    borderColor: theme.id === 'formal' ? theme.colors.primaryDark : theme.colors.soberText,
  },
  selectedDayText: {
    color: theme.colors.text,
    fontWeight: '400',
  },
  todayDot: {
    position: 'absolute',
    bottom: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.hero,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 16,
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 4,
  },
  inactiveDay: { opacity: 0.35 },
  legendText: {
    color: theme.colors.muted,
    fontSize: 12,
  },
  card: { ...theme.effects.card,
    backgroundColor: theme.colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 18,
    gap: 8,
  },
  cardTitle: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  selectedDate: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '500',
  },
  statusText: {
    color: theme.colors.text,
    fontSize: 15,
  },
  secondary: {
    color: theme.colors.muted,
    fontSize: 14,
  },
  summary: { ...theme.effects.card,
    marginTop: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: theme.colors.hero,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitle: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '500',
  },
  summaryNumber: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '400',
  },
  message: {
    alignItems: 'center',
    gap: 12,
    padding: 24,
  },
  errorBox: { ...theme.effects.card,
    marginTop: 16,
    backgroundColor: theme.colors.dangerSurface,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.danger,
  },
  errorText: {
    fontSize: 14,
    color: theme.colors.danger,
  },
  retryButton: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 4,
  },
  retryText: {
    color: theme.colors.text,
    fontWeight: '500',
  },
}));

// Використання ШІ: ШІ згенерував допоміжні функції місячної сітки за правилами календаря, які задала Марія.
