import { parseDate, startOfMonth } from '@internationalized/date';
import { differenceInDays } from 'date-fns';
import { DateRange } from 'react-aria';
import { COMPARE_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const createComparePeriod = (
  actualPeriod: DateRange | { start: string; end: string },
  timeRangeType?: COMPARE_RANGE_TYPE | null
) => {
  if (!actualPeriod?.start || !actualPeriod?.end) {
    return null;
  }

  const finalStart = parseDate(actualPeriod?.start?.toString());
  const finalEnd = parseDate(actualPeriod?.end?.toString());

  if (differenceInDays(new Date(finalEnd.toString()), new Date(finalStart.toString())) > 28) {
    return timeRangeType === COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
      ? {
          start: startOfMonth(finalStart.subtract({ months: 1 })).toString(),
          end: finalEnd.subtract({ months: 1 }).toString()
        }
      : null;
  }

  return timeRangeType === COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
    ? {
        start: finalStart.subtract({ weeks: 1 }).toString(),
        end: finalEnd.subtract({ weeks: 1 }).toString()
      }
    : null;
};
