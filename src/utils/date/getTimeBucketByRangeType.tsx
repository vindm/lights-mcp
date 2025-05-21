import {
  addDays,
  differenceInDays,
  differenceInMonths,
  formatISO,
  startOfYesterday,
  subDays
} from 'date-fns';
import { AdBreakdownSpecsPeriod, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import {
  PERIOD_CONFIG_BY_RANGE_TYPE,
  createPeriodFromRangeType
} from '#/src/utils/date/createPeriodFromRangeType';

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

export const getRangeTypeByTimeBucket = (
  period: AdBreakdownSpecsPeriod | null | undefined,
  timeRangeType: TIME_RANGE_TYPE | null | undefined,
  timeBucket: TimeBucket | null | undefined,
  opts?: {
    customLast?: { n: number; unit: string };
    customSince?: { start: string };
  }
):
  | {
      period: AdBreakdownSpecsPeriod | null | undefined;
      timeRangeType: TIME_RANGE_TYPE | null | undefined;
    }
  | undefined => {
  if (!period && !timeRangeType) {
    return;
  }

  const finalPeriod = period || createPeriodFromRangeType(timeRangeType, opts);

  if (
    timeBucket === TimeBucket.MONTHLY &&
    differenceInMonths(new Date(finalPeriod?.end), new Date(finalPeriod?.start)) < 1
  ) {
    const diffInDays = differenceInDays(new Date(finalPeriod?.end), new Date(finalPeriod?.start));
    const rightDays = Math.min(
      (60 - diffInDays) / 2,
      Math.abs(differenceInDays(new Date(finalPeriod?.end), startOfYesterday()))
    );
    const leftDays = 60 - diffInDays - rightDays;

    return {
      period: {
        start: formatISO(subDays(new Date(finalPeriod?.start), leftDays), {
          representation: 'date'
        }),
        end: formatISO(addDays(new Date(finalPeriod?.end), rightDays), {
          representation: 'date'
        })
      },
      timeRangeType: TIME_RANGE_TYPE.CUSTOM
    };
  }
};
