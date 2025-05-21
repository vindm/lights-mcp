import { CalendarDate } from '@internationalized/date';
import {
  getVisualizationColumns,
  resetPagination
} from '#/packages/model/hooks/AdBreakdownModel/utils';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsPeriod,
  TimeBucket
} from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';
import { setTimeBucketColumn } from './setTimeBucketColumn';

export const setDateRange = (
  modelData: AdBreakdownSpecs,
  value: {
    period: AdBreakdownSpecsPeriod | null;
    timeRangeType: TIME_RANGE_TYPE | null;
    timeBucket: TimeBucket | null;
    compare?: {
      period?: AdBreakdownSpecsPeriod | null;
      timeRangeType?: COMPARE_RANGE_TYPE | null;
    };
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
    customSince?: { start: CalendarDate };
  },
  meta: {
    modelFieldsMap?: ModelFieldsMap;
  }
) => {
  const {
    period,
    timeRangeType = TIME_RANGE_TYPE.CUSTOM,
    timeBucket,
    compare,
    customLast,
    customSince
  } = value;

  const actualPeriod = period || createPeriod(period, timeRangeType);

  const comparePeriod = createComparePeriod(actualPeriod, compare?.period, compare?.timeRangeType);

  const nextModelData: AdBreakdownSpecs = {
    ...modelData,
    pagination: resetPagination(modelData.pagination),
    config: {
      ...modelData.config,
      period,
      timeRangeType: timeRangeType || TIME_RANGE_TYPE.CUSTOM,
      comparePeriod,
      compareTo: compare?.timeRangeType || null,
      customLast,
      customSince: customSince?.start ? { start: customSince.start.toString() } : undefined
    }
  };

  if (!getVisualizationColumns(modelData)?.some((c) => c.propertyName === 'dateStart')) {
    return nextModelData;
  }

  const finalTimeBucket = timeBucket || getTimeBucketByRangeType(period, timeRangeType);

  const nextModelDataWithUpdatedColumns = setTimeBucketColumn(nextModelData, finalTimeBucket);

  return nextModelDataWithUpdatedColumns;
};
