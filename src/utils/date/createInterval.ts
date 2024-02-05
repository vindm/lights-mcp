import { getLocalTimeZone, today } from '@internationalized/date';

export function createInterval(days: number) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }).toString(), end: t.toString() };
}
