import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const TIME_RANGE_LABELS: Record<TIME_RANGE_TYPE, string> = {
  [TIME_RANGE_TYPE.CUSTOM]: 'Custom',
  [TIME_RANGE_TYPE.LAST_7_DAYS]: 'Last 7 days',
  [TIME_RANGE_TYPE.LAST_14_DAYS]: 'Last 14 days',
  [TIME_RANGE_TYPE.LAST_30_DAYS]: 'Last 30 days',
  [TIME_RANGE_TYPE.LAST_90_DAYS]: 'Last 90 days',
  [TIME_RANGE_TYPE.PREVIOUS_WEEK]: 'Previous week',
  [TIME_RANGE_TYPE.PREVIOUS_MONTH]: 'Previous month'
};
