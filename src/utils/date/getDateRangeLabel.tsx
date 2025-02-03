import { formatDateRange } from '#/packages/ui';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const getDateRangeLabel = (period, timeRangeType, opts) => {
  const finalPeriod = createPeriod(period as AdBreakdownSpecsPeriod, timeRangeType);

  return formatDateRange(new Date(finalPeriod.start), new Date(finalPeriod.end), {
    month: 'short',
    day: 'numeric',
    ...opts
  });
};
