import { parseDate } from '@internationalized/date';

export function createPeriod(period: { start: string; end: string }) {
  return { start: parseDate(period.start), end: parseDate(period.end) };
}
