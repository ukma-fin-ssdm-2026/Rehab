// Згенеровано Codex за даними Марії.
import { ScreenScrollView as ScrollView } from '../../components/visual/ScreenScrollView';
import { GlassCard } from '../../components/visual/GlassCard';
import { useState } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { Pressable } from '../../components/ui/TapPressable';
import { router } from 'expo-router';
import { useAuth } from '../../auth/AuthProvider';
import { useInbox } from '../../messages/useMessages';
import { useMessageStyles } from '../../messages/styles';
// AI-GENERATED START
import { markNotificationRead } from '../../api/notifications';
import { notificationActionLabel, openNotificationAction } from '../../messages/navigation';
// AI-GENERATED END

export default function MessagesScreen() {
  const {user}=useAuth();
  return <Inbox key={user?.user_id ?? 'guest'} />;
}
function Inbox() {
  const styles = useMessageStyles();
  const [visible,setVisible]=useState(30);
  // AI-GENERATED START
  const [actionError,setActionError]=useState('');
  const openAction=async(item: NonNullable<ReturnType<typeof useInbox>['data']>['items'][number])=>{
    setActionError('');
    try { await openNotificationAction(item,markNotificationRead,route=>router.push(route)); }
    catch(cause) { setActionError(cause instanceof Error ? cause.message : 'Не вдалося відкрити повідомлення'); }
  };
  // AI-GENERATED END
  const {data,loading,error,reload}=useInbox(visible);
  return <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>Повідомлення</Text>
    {loading && <ActivityIndicator accessibilityLabel="Завантаження повідомлень" />}
    {!!error && <GlassCard style={styles.card}><Text style={styles.error}>{error}</Text><Pressable onPress={()=>void reload()}><Text style={styles.link}>Спробувати ще раз</Text></Pressable></GlassCard>}
    {/* AI-GENERATED START */}
    {!!actionError && <Text style={styles.error}>{actionError}</Text>}
    {/* AI-GENERATED END */}
    {data && !error && <>
      {data.items.length === 0 && <Text style={styles.text}>Повідомлень поки немає.</Text>}
      {data.items.map(item=><GlassCard key={item.notification_id} style={styles.card}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${item.read_at ? 'Прочитано' : 'Непрочитано'}: ${item.title}`}
          onPress={()=>router.push({pathname:'/messages/[notification_id]',params:{notification_id:String(item.notification_id)}})}>
          <Text style={styles.field}>{item.read_at ? '' : '● '}{item.title}</Text>
          <Text style={styles.text}>{item.body}</Text>
          <Text style={styles.muted}>{new Date(item.created_at).toLocaleString('uk-UA')}</Text>
        </Pressable>
        {/* AI-GENERATED START */}
        <Pressable accessibilityRole="button" style={styles.button} onPress={()=>void openAction(item)}>
          <Text style={styles.buttonText}>{notificationActionLabel(item.kind,item.can_view_mentee,item.can_support)}</Text>
        </Pressable>
        {/* AI-GENERATED END */}
      </GlassCard>)}
      {data.items.length < data.total && <Pressable disabled={loading} style={styles.button} onPress={()=>setVisible(value=>value+30)}><Text style={styles.buttonText}>Завантажити ще</Text></Pressable>}
    </>}
  </ScrollView>;
}
