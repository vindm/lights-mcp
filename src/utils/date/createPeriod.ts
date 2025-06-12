import { CalendarDate, parseDate } from '@internationalized/date';
import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';

export function createPeriod(
  period?: AdBreakdownSpecsPeriod | null,
  timeRangeType?: TIME_RANGE_TYPE | null,
  opts?: {
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
    customSince?: { start: string };
  }
): { start: CalendarDate; end: CalendarDate } | null {
  const finalPeriod =
    period || createPeriodFromRangeType(timeRangeType ?? TIME_RANGE_TYPE.LAST_14_DAYS, opts);

  if (!finalPeriod || Object.keys(finalPeriod).length === 0) {
    return null;
  }

  return {
    start: parseDate(finalPeriod.start.toString()),
    end: parseDate(finalPeriod.end.toString())
  };
}
