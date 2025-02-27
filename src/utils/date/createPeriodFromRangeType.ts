import {
  endOfMonth,
  endOfWeek,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  today
} from '@internationalized/date';
import { CUSTOM_LAST_UNIT } from '#/src/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const PERIOD_CONFIG_BY_RANGE_TYPE = {
  [TIME_RANGE_TYPE.CUSTOM]: null,
  [TIME_RANGE_TYPE.LAST_7_DAYS]: { target: 'now', days: 6 },
  [TIME_RANGE_TYPE.LAST_14_DAYS]: { target: 'now', days: 13 },
  [TIME_RANGE_TYPE.LAST_30_DAYS]: { target: 'now', days: 29 },
  [TIME_RANGE_TYPE.LAST_90_DAYS]: { target: 'now', days: 89 },
  [TIME_RANGE_TYPE.PREVIOUS_WEEK]: { target: 'week', days: 7 },
  [TIME_RANGE_TYPE.PREVIOUS_MONTH]: { target: 'month', days: 0 },
  [TIME_RANGE_TYPE.THIS_MONTH]: { target: 'month', days: 0 },
  [TIME_RANGE_TYPE.THIS_WEEK]: { target: 'week', days: 0 },
  [TIME_RANGE_TYPE.CUSTOM_LAST]: null,
  [TIME_RANGE_TYPE.CUSTOM_SINCE]: null
};

export const createPeriodFromRangeType = (
  timeRangeType: TIME_RANGE_TYPE,
  opts: {
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
    customSince?: { start: string };
  } = {
    customLast: { n: 3, unit: CUSTOM_LAST_UNIT.DAY }
  }
) => {
  const now = today(getLocalTimeZone());
  const yesterday = now.subtract({ days: 1 });
  const lastWeek = startOfWeek(now, 'en-US');
  const lastMonth = startOfMonth(now).subtract({ days: 1 });

  const startOfThisWeek = startOfWeek(now, 'en-GB');
  const endOfThisWeek = endOfWeek(now, 'en-GB');

  const startOfThisMonth = startOfMonth(now);
  const endOfThisMonth = endOfMonth(now);

  const startOfPreviousWeek = startOfThisWeek.subtract({ weeks: 1 });
  const endOfPreviousWeek = endOfThisWeek.subtract({ weeks: 1 });

  const startOfPreviousMonth = startOfThisMonth.subtract({ months: 1 });
  const endOfPreviousMonth = endOfMonth(startOfPreviousMonth);

  switch (timeRangeType) {
    case TIME_RANGE_TYPE.THIS_WEEK:
      return {
        start: startOfThisWeek.toString(),
        end: endOfThisWeek.toString()
      };

    case TIME_RANGE_TYPE.THIS_MONTH:
      return {
        start: startOfThisMonth.toString(),
        end: endOfThisMonth.toString()
      };

    case TIME_RANGE_TYPE.PREVIOUS_WEEK:
      return {
        start: startOfPreviousWeek.toString(),
        end: endOfPreviousWeek.toString()
      };

    case TIME_RANGE_TYPE.PREVIOUS_MONTH:
      return {
        start: startOfPreviousMonth.toString(),
        end: endOfPreviousMonth.toString()
      };

    case TIME_RANGE_TYPE.CUSTOM_SINCE: {
      return {
        start: opts?.customSince?.start ?? now.subtract({ days: 4 }).toString(),
        end: now.toString()
      };
    }

    case TIME_RANGE_TYPE.CUSTOM_LAST: {
      const config = {
        n: opts?.customLast?.n || 3,
        target:
          opts?.customLast?.unit === CUSTOM_LAST_UNIT.WEEK
            ? 'week'
            : opts?.customLast?.unit === CUSTOM_LAST_UNIT.MONTH
              ? 'month'
              : 'now'
      };

      const target =
        config.target === 'now'
          ? yesterday
          : config.target === 'week'
            ? lastWeek
            : config.target === 'month'
              ? lastMonth
              : null;

      const datePeriod = target && {
        start: target
          .subtract({
            ...(opts?.customLast?.unit === CUSTOM_LAST_UNIT.WEEK
              ? { weeks: config.n }
              : opts?.customLast?.unit === CUSTOM_LAST_UNIT.MONTH
                ? { months: config.n }
                : { days: config.n })
          })
          .add({ days: 1 })
          .toString(),
        end: target.toString()
      };

      return datePeriod;
    }

    default: {
      const config = PERIOD_CONFIG_BY_RANGE_TYPE[timeRangeType];

      if (!config) return null;

      const target =
        config.target === 'now'
          ? yesterday
          : config.target === 'week'
            ? lastWeek
            : config.target === 'month'
              ? lastMonth
              : null;

      return (
        target && {
          start: target
            .subtract({
              days: config.days
            })
            .toString(),
          end: target.toString()
        }
      );
    }
  }
};
