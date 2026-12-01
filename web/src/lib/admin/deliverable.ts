/**
 * Людина, якій добірку можна доставити. Бот заблоковано, а пошти немає: двигун
 * таку пропускає (planChannel, TELEGRAM_UNREACHABLE) і нічого не пише в digest_runs.
 * Без цієї умови 01.12 обидві такі людини дали лист «No digest run for 175 h»,
 * хоча таймер на VPS ішов щогодини.
 */
export const DELIVERABLE_SQL =
  "NOT (u.telegram_id IS NOT NULL AND u.telegram_unreachable_at IS NOT NULL AND COALESCE(u.email, '') = '')";
