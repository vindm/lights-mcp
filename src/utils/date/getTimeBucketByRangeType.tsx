import { differenceInDays } from 'date-fns';
import { AdBreakdownSpecsPeriod, TimeBucket } from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { PERIOD_CONFIG_BY_RANGE_TYPE } from '#/src/utils/date/createPeriodFromRangeType';

export const getTimeBucketByRangeType = (
  period: AdBreakdownSpecsPeriod | null | undefined,
  timeRangeType: TIME_RANGE_TYPE | null | undefined
): TimeBucket => {
  const diffInDays = period?.start
    ? differenceInDays(new Date(period?.end), new Date(period?.start))
    : PERIOD_CONFIG_BY_RANGE_TYPE[timeRangeType || TIME_RANGE_TYPE.CUSTOM]?.days;

  if (!diffInDays || diffInDays < 21) {
    return TimeBucket.DAILY;
  }

  if (diffInDays < 45) {
    return TimeBucket.WEEKLY;
  }

  return TimeBucket.MONTHLY;
};
