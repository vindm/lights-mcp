import { parseDate } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';

export function createPeriod(
  period?: { start: string; end: string } | null,
  timeRangeType?: TIME_RANGE_TYPE
) {
  const finalPeriod =
    period || createPeriodFromRangeType(timeRangeType || TIME_RANGE_TYPE.LAST_14_DAYS);

  return finalPeriod && { start: parseDate(finalPeriod.start), end: parseDate(finalPeriod.end) };
}
