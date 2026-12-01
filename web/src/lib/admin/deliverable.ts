/**
 * Людина, якій двигун може доставити добірку: та сама умова, що planChannel у
 * engine/src/digest/deliver.ts (порожній рядок там теж «немає»). Є пошта, або є
 * Telegram, не позначений недосяжним. Кого двигун пропускає, той у digest_runs не
 * лишає нічого, тож рахувати його «тим, хто чекає» означає хибну тривогу:
 * 01.12 обидві людини заблокували бота й не мали пошти, і прийшов лист
 * «No digest run for 175 h», хоча таймер на VPS ішов щогодини.
 */
export const DELIVERABLE_SQL =
  "(COALESCE(u.email, '') <> '' OR (COALESCE(u.telegram_id, '') <> '' AND COALESCE(u.telegram_unreachable_at, '') = ''))";
