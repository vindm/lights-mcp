import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';

export const initConfig = (
  value: Partial<AdBreakdownSpecs>,
  context: InitModelContext | undefined
) => {
  const { modelFieldsMap, withMultipleBreakdowns } = context || {};
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  if (!config.breakdowns) {
    config.breakdowns = [config.breakdown].filter(Boolean);
  }

  config.breakdowns = withMultipleBreakdowns ? config.breakdowns : config.breakdowns.slice(0, 1);

  if (
    modelFieldsMap &&
    (!config.breakdowns.length ||
      config.breakdowns.some((breakdown) => !modelFieldsMap.has(breakdown)))
  ) {
    const firstVisibleDimension = (Array.from(modelFieldsMap) as [Breakdown, ModelField][]).find(
      (dimension) => dimension[1].fieldType === ModelFieldType.DIMENSION && dimension[1].visible
    );

    if (firstVisibleDimension) {
      config.breakdowns = [firstVisibleDimension[0]];
    } else {
      config.breakdowns = [Breakdown.AD_NAME];
    }
  }

  config.selectedRows = config.selectedRows && config.selectedRows?.filter(Boolean);
  config.selectedVisualization = config.selectedVisualization || (value ? ChartType.GALLERY : null);

  config.filters = (config.filters || []).filter((filter) =>
    filter.conditions.every(
      (condition) => !modelFieldsMap || modelFieldsMap.has(condition.propertyName)
    )
  );

  const sort = (config.sort || []).filter(
    (field) => !modelFieldsMap || modelFieldsMap.has(field.propertyName)
  );

  config.sort = sort?.length ? sort : null;

  const uniqueCurrencies = [...new Set(context?.adsAccounts?.map((account) => account.currency))];
  const preselectedCurrency = uniqueCurrencies[0];

  config.convertToCurrency =
    value?.config?.adsAccountIds?.length && value?.config?.adsAccountIds?.length > 1
      ? config.convertToCurrency || preselectedCurrency
      : undefined;

  if (!config.period && !config.timeRangeType) {
    config.timeRangeType = TIME_RANGE_TYPE.LAST_14_DAYS;
    config.period = null;
  } else {
    config.timeRangeType = config.timeRangeType || TIME_RANGE_TYPE.CUSTOM;
    config.period = config.timeRangeType === TIME_RANGE_TYPE.CUSTOM ? config.period : null;
  }

  const period = config.period || createPeriodFromRangeType(config.timeRangeType);

  if (context?.withCompare && period) {
    config.compareTimeRangeType = COMPARE_RANGE_TYPE.PREVIOUS_PERIOD;
    config.comparePeriod = createComparePeriod(
      period,
      config.comparePeriod,
      config.compareTimeRangeType
    );
  } else {
    config.comparePeriod = null;
    config.compareTimeRangeType = null;
  }
};
