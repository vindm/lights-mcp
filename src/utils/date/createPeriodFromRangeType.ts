import { getLocalTimeZone, startOfMonth, startOfWeek, today } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const PERIOD_CONFIG_BY_RANGE_TYPE = {
  [TIME_RANGE_TYPE.CUSTOM]: null,
  [TIME_RANGE_TYPE.LAST_7_DAYS]: { target: 'now', days: 6 },
  [TIME_RANGE_TYPE.LAST_14_DAYS]: { target: 'now', days: 13 },
  [TIME_RANGE_TYPE.LAST_30_DAYS]: { target: 'now', days: 29 },
  [TIME_RANGE_TYPE.LAST_90_DAYS]: { target: 'now', days: 89 },
  [TIME_RANGE_TYPE.PREVIOUS_WEEK]: { target: 'week', days: 6 },
  [TIME_RANGE_TYPE.PREVIOUS_MONTH]: { target: 'month', days: 30 }
};

export const createPeriodFromRangeType = (timeRangeType: TIME_RANGE_TYPE) => {
  const now = today(getLocalTimeZone());
  const yesterday = now.subtract({ days: 1 });
  const lastWeek = startOfWeek(now, 'en-US');
  const lastMonth = startOfMonth(now).subtract({ days: 1 });

  const config = PERIOD_CONFIG_BY_RANGE_TYPE[timeRangeType];

  const target =
    config?.target === 'now'
      ? yesterday
      : config?.target === 'week'
        ? lastWeek
        : config?.target === 'month'
          ? lastMonth
          : null;

  if (config?.target == 'month') {
    // special case. Month needs to go from start to stop
    return (
      target && {
        start: startOfMonth(target).toString(),
        end: target.toString()
      }
    );
  }

  return (
    target && {
      start: target.subtract({ days: config?.days }).toString(),
      end: target.toString()
    }
  );
};
