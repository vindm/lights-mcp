import { parseDate } from '@internationalized/date';
import { addDays, differenceInMonths, differenceInWeeks } from 'date-fns';
import { DateRange } from 'react-aria';
import { COMPARE_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const createComparePeriod = (
  actualPeriod: DateRange | { start: string; end: string },
  timeRangeType?: COMPARE_RANGE_TYPE | null
) => {
  if (
    !actualPeriod?.start ||
    !actualPeriod?.end ||
    timeRangeType !== COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
  ) {
    return null;
  }

  const finalStart = parseDate(actualPeriod.start.toString());
  const finalEnd = parseDate(actualPeriod.end.toString());

  const adjustedEnd = addDays(new Date(finalEnd.toString()), 1);

  const weeksDiff = differenceInWeeks(adjustedEnd, new Date(finalStart.toString()));
  const monthsDiff = differenceInMonths(adjustedEnd, new Date(finalStart.toString()));

  if (weeksDiff <= 4) {
    return {
      start: finalStart.subtract({ weeks: weeksDiff || 1 }).toString(),
      end: finalEnd.subtract({ weeks: weeksDiff || 1 }).toString()
    };
  }

  return {
    start: finalStart.subtract({ months: monthsDiff || 1 }).toString(),
    end: finalEnd.subtract({ months: monthsDiff || 1 }).toString()
  };
};
