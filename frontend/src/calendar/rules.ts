import type { CalendarEntry, DayStatus, DrinkType, EntryCreate, TriggerCategory } from '../api/calendar';

export const drinkTypes: { label: string; value: DrinkType }[] = [
  { label: 'Пиво', value: 'beer' }, { label: 'Вино', value: 'wine' },
  { label: 'Міцний алкоголь', value: 'spirits' }, { label: 'Коктейль', value: 'cocktail' },
  { label: 'Інше', value: 'other' },
];
export const triggers: { label: string; value: TriggerCategory | null }[] = [
  { label: 'Не вказано', value: null }, { label: 'Стрес', value: 'stress' },
  { label: 'Свято', value: 'holiday' }, { label: 'Компанія', value: 'social' },
  { label: 'Інше', value: 'other' },
];
export type DraftDrink = { id: number; type: DrinkType; volume: string };
export type EntryDraft = {
  date: string; status: DayStatus; trigger_category: TriggerCategory | null;
  drinks: Omit<DraftDrink, 'id'>[]; comment: string;
};

export function kyivDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const value = (name: string) => parts.find(part => part.type === name)!.value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}

export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function showTriggerComment(status: DayStatus, trigger: TriggerCategory | null): boolean {
  return status === 'relapse' && trigger === 'other';
}

export function entryPayload(draft: EntryDraft, start: string, today: string,
  now = Date.now()): EntryCreate {
  if (!validDate(draft.date)) throw new Error('Введи коректну дату у форматі РРРР-ММ-ДД.');
  if (draft.date < start || draft.date > today) throw new Error(`Дата має бути від ${start} до ${today}.`);
  if (!canEdit(draft.date, now)) throw new Error('Запис можна створити лише протягом 48 годин від обраної дати.');
  if (draft.status !== 'relapse') throw new Error('Новий запис може бути лише зі статусом «Випив».');
  const comment = showTriggerComment(draft.status, draft.trigger_category) ? draft.comment.trim() : '';
  if (Array.from(comment).length > 2000) throw new Error('Коментар — не більше 2000 символів.');
  const drinks = draft.drinks.map(drink => {
    const volume = Number(drink.volume);
    if (!/^\d+$/.test(drink.volume) || !Number.isSafeInteger(volume) || volume <= 0) {
      throw new Error('Для кожного напою вкажи додатний цілий об’єм у мілілітрах.');
    }
    return { type: drink.type, volume_ml: volume };
  });
  return { date: draft.date, status: draft.status,
    trigger_category: draft.trigger_category,
    drinks, comment: comment || null };
}

function kyivMidnight(value: string): number {
  if (!validDate(value)) return Number.NaN;
  const target = Date.parse(`${value}T00:00:00Z`);
  let guess = target;
  for (let attempt = 0; attempt < 4; attempt++) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date(guess));
    const valueOf = (name: string) => Number(parts.find(part => part.type === name)!.value);
    const localAsUtc = Date.UTC(valueOf('year'), valueOf('month') - 1, valueOf('day'),
      valueOf('hour'), valueOf('minute'), valueOf('second'));
    const adjustment = target - localAsUtc;
    guess += adjustment;
    if (adjustment === 0) break;
  }
  return guess;
}

export function canEdit(entryDate: string, now = Date.now()): boolean {
  const deadline = kyivMidnight(entryDate) + 48 * 60 * 60 * 1000;
  return Number.isFinite(deadline) && Number.isFinite(now) && now <= deadline;
}

export function dayStatus(date: string, entry: Pick<CalendarEntry, 'status'> | undefined,
  start: string | null, today: string): DayStatus | 'empty' {
  if (!start || date < start || date > today) return 'empty';
  return entry?.status ?? 'sober';
}

export function shiftedMonth(year: number, month: number, offset: number) {
  const value = new Date(year, month + offset, 1);
  const selectedDate = `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-01`;
  return { value, selectedDate };
}
