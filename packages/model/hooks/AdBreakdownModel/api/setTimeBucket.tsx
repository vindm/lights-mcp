import { setDateRange } from '#/packages/model/hooks/AdBreakdownModel/api/setDateRange';
import { AdBreakdownSpecs, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { getRangeTypeByTimeBucket } from '#/src/utils/date/getTimeBucketByRangeType';
import { setTimeBucketColumn } from './setTimeBucketColumn';

export const setTimeBucket = (
  modelData: AdBreakdownSpecs,
  timeBucket: TimeBucket | null,
  context: { modelFieldsMap?: ModelFieldsMap }
): AdBreakdownSpecs => {
  const config = modelData.config;

  const { period, timeRangeType } = config;
  const dateRange = getRangeTypeByTimeBucket(period, timeRangeType, timeBucket);

  if (dateRange) {
    return setDateRange(
      modelData,
      {
        period: dateRange.period,
        timeRangeType: dateRange.timeRangeType,
        timeBucket
      },
      { modelFieldsMap: context.modelFieldsMap }
    );
  } else {
    return setTimeBucketColumn(modelData, timeBucket);
  }
};
