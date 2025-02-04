import { differenceInDays, formatISO, subDays } from 'date-fns';
import { COMPARE_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const createComparePeriod = (
  actualPeriod: { start: string; end: string },
  period?: { start: string; end: string },
  timeRangeType?: COMPARE_RANGE_TYPE
) => {
  return timeRangeType === COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
    ? {
        start: formatISO(
          subDays(
            new Date(actualPeriod?.start),
            1 + differenceInDays(new Date(actualPeriod?.end), new Date(actualPeriod?.start))
          ),
          {
            representation: 'date'
          }
        ),
        end: formatISO(subDays(new Date(actualPeriod?.start), 1), {
          representation: 'date'
        })
      }
    : null;
};
