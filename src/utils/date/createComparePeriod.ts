import { parseDate } from '@internationalized/date';
import { addDays, differenceInWeeks } from 'date-fns';
import { DateRange } from 'react-aria';
import { COMPARE_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';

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

  const startDate = new Date(finalStart.toString());
  const endDate = addDays(new Date(finalEnd.toString()), 1);

  const weeksDiff = Math.max(differenceInWeeks(endDate, startDate), 1);

  return {
    start: finalStart.subtract({ weeks: weeksDiff }).toString(),
    end: finalEnd.subtract({ weeks: weeksDiff }).toString()
  };
};
