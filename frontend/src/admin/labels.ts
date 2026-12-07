// AI-GENERATED START
import type { ComplaintStatus } from '../api/admin';

export const STATUS_LABELS: Record<ComplaintStatus, string> = {
  pending: 'Відкрита',
  approved: 'Схвалена',
  rejected: 'Відхилена',
};

export const statusColors = { pending: '#f1d48e', approved: '#a7e2ac', rejected: '#ffb6bd' };

export function reviewError(error: unknown, fallback: string) {
  if (error instanceof TypeError) return 'Помилка з’єднання. Перевірте інтернет і спробуйте ще раз.';
  return error instanceof Error ? error.message : fallback;
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}
// AI-GENERATED END
