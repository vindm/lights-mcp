import { AdBreakdownSpecsPeriod } from '#/packages/model/types/AdBreakdownModel';
import { COMPARE_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { formatDateRange } from '#/packages/ui';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const getDateRangeLabel = (period, timeRangeType, opts) => {
  const finalPeriod = createPeriod(period as AdBreakdownSpecsPeriod, timeRangeType);

  if (!finalPeriod) {
    return '';
  }

  return formatDateRange(new Date(finalPeriod.start), new Date(finalPeriod.end), {
    month: 'short',
    day: 'numeric',
    ...opts
  });
};

export const getCompareDateRangeLabel = (
  actualPeriod: { start: string; end: string } | null,
  period?: { start: string; end: string },
  timeRangeType?: COMPARE_RANGE_TYPE,
  opts?: any
) => {
  const finalPeriod = actualPeriod && createComparePeriod(actualPeriod, period, timeRangeType);

  if (!finalPeriod) {
    return '';
  }

  return formatDateRange(new Date(finalPeriod.start), new Date(finalPeriod.end), {
    month: 'short',
    day: 'numeric',
    ...opts
  });
};
