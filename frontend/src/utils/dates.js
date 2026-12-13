export const getDateKey = (date = new Date(), timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC') => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

export const getBrowserTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

export const getWeekStartDateKey = (date = new Date(), timeZone = getBrowserTimeZone()) => {
  const localDate = getDateKey(date, timeZone);
  const weekStart = new Date(`${localDate}T12:00:00Z`);
  weekStart.setUTCDate(weekStart.getUTCDate() - weekStart.getUTCDay());
  return weekStart.toISOString().slice(0, 10);
};

export const formatDateKey = (dateKey, options, timeZone = getBrowserTimeZone()) =>
  new Date(`${String(dateKey).slice(0, 10)}T12:00:00Z`).toLocaleDateString('en', { ...options, timeZone });

