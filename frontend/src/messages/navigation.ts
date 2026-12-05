// AI-GENERATED START
import type { Notification } from '../api/notifications';

type NotificationRoute =
  | { pathname: '/add-entry'; params: { date: string } }
  | { pathname: '/messages/[notification_id]'; params: { notification_id: string } };

export async function openNotificationAction(
  notification: Pick<Notification, 'notification_id' | 'kind' | 'business_date'>,
  markRead: (id: number) => Promise<unknown>,
  navigate: (route: NotificationRoute) => void,
) {
  if (notification.kind === 'daily_reminder') {
    await markRead(notification.notification_id);
    navigate({ pathname: '/add-entry', params: { date: notification.business_date } });
    return;
  }
  navigate({
    pathname: '/messages/[notification_id]',
    params: { notification_id: String(notification.notification_id) },
  });
}

export function notificationActionLabel(kind: Notification['kind'], canViewMentee: boolean, canSupport: boolean) {
  if (kind === 'daily_reminder') return 'Відкрити запис за день';
  if (kind === 'relapse' && canViewMentee && canSupport) return 'Статистика й підтримка';
  if (kind === 'relapse' && canViewMentee) return 'Статистика підопічного';
  if (kind === 'relapse' && canSupport) return 'Надіслати підтримку';
  return kind === 'support_comment' ? 'Відкрити коментар' : 'Переглянути повідомлення';
}
// AI-GENERATED END
