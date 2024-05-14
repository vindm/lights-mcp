import { getLocalTimeZone, startOfMonth, startOfWeek, today } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const PERIOD_CONFIG_BY_RANGE_TYPE = {
  [TIME_RANGE_TYPE.CUSTOM]: null,
  [TIME_RANGE_TYPE.LAST_7_DAYS]: { target: 'now', days: 7 },
  [TIME_RANGE_TYPE.LAST_14_DAYS]: { target: 'now', days: 14 },
  [TIME_RANGE_TYPE.LAST_30_DAYS]: { target: 'now', days: 30 },
  [TIME_RANGE_TYPE.LAST_90_DAYS]: { target: 'now', days: 90 },
  [TIME_RANGE_TYPE.PREVIOUS_WEEK]: { target: 'week', days: 7 },
  [TIME_RANGE_TYPE.PREVIOUS_MONTH]: { target: 'month', days: 30 }
};

export const createPeriodFromRangeType = (timeRangeType: TIME_RANGE_TYPE) => {
  const now = today(getLocalTimeZone());
  const lastWeek = startOfWeek(now, 'en-US');
  const lastMonth = startOfMonth(now).subtract({ days: 1 });

  const config = PERIOD_CONFIG_BY_RANGE_TYPE[timeRangeType];

  const target =
    config?.target === 'now'
      ? now
      : config?.target === 'week'
        ? lastWeek
        : config?.target === 'month'
          ? lastMonth
          : null;

  return (
    target && {
      start: target.subtract({ days: config?.days }).toString(),
      end: target.toString()
    }
  );
};
