import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';

export const TIME_RANGE_LABELS: Record<TIME_RANGE_TYPE, string> = {
  [TIME_RANGE_TYPE.CUSTOM]: 'Custom',
  [TIME_RANGE_TYPE.CUSTOM_LAST]: 'Last',
  [TIME_RANGE_TYPE.CUSTOM_SINCE]: 'Since',
  [TIME_RANGE_TYPE.LAST_7_DAYS]: 'Last 7 days',
  [TIME_RANGE_TYPE.LAST_14_DAYS]: 'Last 14 days',
  [TIME_RANGE_TYPE.LAST_30_DAYS]: 'Last 30 days',
  [TIME_RANGE_TYPE.LAST_90_DAYS]: 'Last 90 days',
  [TIME_RANGE_TYPE.PREVIOUS_WEEK]: 'Previous week',
  [TIME_RANGE_TYPE.PREVIOUS_MONTH]: 'Previous month',
  [TIME_RANGE_TYPE.THIS_WEEK]: 'This week',
  [TIME_RANGE_TYPE.THIS_MONTH]: 'This month'
};

export const CUSTOM_LAST_UNIT_LABELS: Record<CUSTOM_LAST_UNIT, string> = {
  [CUSTOM_LAST_UNIT.DAY]: 'days',
  [CUSTOM_LAST_UNIT.WEEK]: 'weeks',
  [CUSTOM_LAST_UNIT.MONTH]: 'months',
  [CUSTOM_LAST_UNIT.YEAR]: 'years'
};

export const CUSTOM_LAST_UNIT_MS = {
  [CUSTOM_LAST_UNIT.DAY]: 86400,
  [CUSTOM_LAST_UNIT.WEEK]: 604800,
  [CUSTOM_LAST_UNIT.MONTH]: 2592000,
  [CUSTOM_LAST_UNIT.YEAR]: 31536000
};
