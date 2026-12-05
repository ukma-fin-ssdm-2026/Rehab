// Згенеровано Codex за даними Марії.
import { LinearGradient } from 'expo-linear-gradient';
import { IconBadge } from '../../components/visual/IconBadge';
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { JourneyOrb } from '../../components/visual/JourneyOrb';
import { LotusMark } from '../../components/visual/LotusMark';
import { useUnreadMessages } from '../../messages/useMessages';
import { useProfile } from '../../profile/ProfileProvider';
import { useMessageText } from '../../messages/useMessageText';
import { ActivityIndicator, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { router } from 'expo-router';
import { useProgressStatistics } from '../../progress/useProgressStatistics';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';
import { FIXED_GOAL_DAYS, GOAL_LABELS } from '../../constants/goals';
// AI-GENERATED START
import { Ionicons } from '@expo/vector-icons';
// AI-GENERATED END

export default function HomeScreen() {
  const theme = useVisualTheme();
  const { width } = useWindowDimensions();
  const compactTitle = width <= 340 && theme.id !== 'formal';
  const styles = useStyles();
  const messageText=useMessageText();
  const unread = useUnreadMessages();
  const { profile } = useProfile();
  const motivation = profile ? messageText('home.motivation', profile.message_style).body : '';
  const { data, loading, error, reload: loadStatistics } = useProgressStatistics();
  const completedGoals = data?.completed_goal_days ?? [];
  const activeGoal = FIXED_GOAL_DAYS.find(days => !completedGoals.includes(days)) ?? null;
  const goalProgress = activeGoal === null ? 0 : Math.min(data?.current_streak ?? 0, activeGoal);

  return (
    <ScrollView emphasizedBackdrop contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.brandRow}><LotusMark size={26} /><Text style={styles.eyebrow}>ТВІЙ ПРОСТІР</Text></View>
        {/* AI-GENERATED START */}
        <Pressable style={styles.mailButton} accessibilityRole="button" accessibilityLabel={unread.error ? 'Повідомлення. Не вдалося оновити лічильник' : `Повідомлення. Непрочитаних: ${unread.data?.count ?? 'завантаження'}`} onPress={()=>router.push('/messages')}>
          <Ionicons name="notifications-outline" size={24} color={theme.colors.text} />
          {unread.data && unread.data.count > 0 && <View style={styles.unreadBadge}><Text style={styles.unreadBadgeText}>{unread.data.count > 99 ? '99+' : unread.data.count}</Text></View>}
          {unread.error && <View style={styles.unreadDot} />}
        </Pressable>
        {/* AI-GENERATED END */}
      </View>
      <Text style={[styles.title, compactTitle && styles.compactTitle]}>{profile && profile.message_style !== 'formal' ? messageText('home.motivation',profile.message_style).title : 'Привіт!'}</Text>
      <Text style={styles.subtitle}>
        {motivation}
      </Text>

      <Text style={styles.muted}>Дні без записів від початку відстеження враховуються як тверезі.</Text>

      {loading && (
        <View style={styles.message}>
          <ActivityIndicator size="large" color={theme.colors.highlight} />
          <Text style={styles.muted}>Завантажуємо твою статистику...</Text>
        </View>
      )}

      {!!error && (
        <GlassCard style={styles.errorBox}>
          <Text style={styles.errorTitle}>Не вдалося завантажити дані</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retry} onPress={loadStatistics}>
            <Text style={styles.retryText}>Спробувати ще раз</Text>
          </Pressable>
        </GlassCard>
      )}

      {data && !loading && !error && (
        <>
          <JourneyOrb total={data.total_sober_days} />

          <View style={styles.grid}>
            <GlassCard style={styles.card}>
              <IconBadge name="trending-up-outline" />
              <Text style={styles.cardNumber}>{data.current_streak}</Text>
              <Text style={styles.cardLabel}>Поточна серія</Text>
            </GlassCard>
            <GlassCard style={styles.card}>
              <IconBadge name="flash-outline" />
              <Text style={styles.cardNumber}>{data.longest_streak}</Text>
              <Text style={styles.cardLabel}>Найкраща серія</Text>
            </GlassCard>
          </View>

          <GlassCard illustrated style={styles.goalCard}>
            <Text style={styles.goalTitle}>Твій поточний етап</Text>
            {activeGoal === null ? (
              <Text style={styles.goalText}>Усі етапи виконано!</Text>
            ) : (
              <>
                <Text style={styles.goalNumber}>
                  {GOAL_LABELS[activeGoal]}
                </Text>
                <Text style={styles.muted}>
                  Прогрес: {goalProgress} із {activeGoal}
                </Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.min(
                          100,
                          (goalProgress / activeGoal) * 100,
                        )}%`,
                      },
                    ]}
                  />
                </View>
              </>
            )}
          </GlassCard>
        </>
      )}

      <Pressable
        style={styles.button}
        onPress={() => router.push('/add-entry')}
      >
        <LinearGradient pointerEvents="none" colors={theme.gradients.button} start={{x:0,y:0}} end={{x:1,y:1}}
          style={{position:'absolute',top:0,right:0,bottom:0,left:0,borderRadius:26}} />
        <Text style={styles.buttonText}>＋  Додати запис</Text>
      </Pressable>
    </ScrollView>
  );
}

const useStyles = createThemedStyles(theme => StyleSheet.create({
  // AI-GENERATED START
  mailButton: { ...theme.effects.card, width:54, height:54, borderRadius:19, justifyContent:'center', alignItems:'center', backgroundColor:theme.colors.surface, borderWidth:1, borderColor:theme.colors.border },
  unreadBadge: { position:'absolute', top:-5, right:-5, minWidth:22, height:22, paddingHorizontal:5, borderRadius:11, alignItems:'center', justifyContent:'center', backgroundColor:theme.id === 'formal' ? '#D94F64' : theme.colors.primary, borderWidth:2, borderColor:theme.colors.background },
  unreadBadgeText: { color:theme.id === 'formal' ? '#FFFFFF' : theme.colors.onPrimary, fontSize:11, fontWeight:'700' },
  unreadDot: { position:'absolute', top:2, right:2, width:10, height:10, borderRadius:5, backgroundColor:theme.id === 'formal' ? '#D94F64' : theme.colors.navTint },
  // AI-GENERATED END
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap'},
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    padding: 24,
    paddingTop: 32,
    gap: 18,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 2,
    color: theme.colors.highlight,
  },
  title: {
    fontSize: 32,
    fontWeight: '400',
    color: theme.colors.text,
  },
  compactTitle: { fontSize: 27 },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.muted,
    marginTop: -12,
  },
  hero: {
    backgroundColor: theme.colors.hero,
    borderRadius: 24,
    padding: 24,
    gap: 8,
  },
  heroLabel: {
    fontSize: 15,
    color: theme.colors.heroMuted,
  },
  heroNumber: {
    fontSize: 52,
    fontWeight: '400',
    color: theme.colors.text,
  },
  heroCaption: {
    fontSize: 14,
    color: theme.colors.heroMuted,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: theme.id === 'zen' ? 32 : 0,
  },
  card: { ...theme.effects.card,
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 20,
    padding: 18,
    gap: 8,
  },
  cardIcon: {
    fontSize: 24,
    color: theme.colors.highlight,
  },
  cardNumber: {
    fontSize: 28,
    fontWeight: '400',
    color: theme.colors.text,
  },
  cardLabel: {
    fontSize: 13,
    color: theme.colors.muted,
  },
  goalCard: { ...theme.effects.card,
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 20,
    gap: 10,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  goalText: {
  fontSize: 16,
  fontWeight: '500',
  color: theme.colors.highlight,
  },
  goalNumber: {
    fontSize: 25,
    fontWeight: '400',
    color: theme.colors.highlight,
  },
  progressTrack: {
    height: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.highlight,
    borderRadius: 8,
  },
  muted: {
    fontSize: 14,
    color: theme.colors.muted,
  },
  message: {
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  errorBox: { ...theme.effects.card,
    backgroundColor: theme.colors.dangerSurface,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.danger,
  },
  errorText: {
    color: theme.colors.danger,
  },
  retry: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  retryText: {
    color: theme.colors.text,
    fontWeight: '500',
  },
  button: {
    ...theme.effects.button,
    backgroundColor: theme.colors.primary,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: theme.colors.buttonBorder,
    alignItems: 'center',
    padding: 17,
    marginTop: 2,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.onPrimary,
  },
}));

// Використання ШІ: ШІ підготував початкові повідомлення завантаження й повтору за вимогою Марії показувати дані з API.
