import { differenceInDays, formatISO, subDays } from 'date-fns';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';

export const initConfig = (
  value: Partial<AdBreakdownSpecs>,
  context: InitModelContext | undefined
) => {
  const { modelFieldsMap } = context || {};
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  if (modelFieldsMap && !modelFieldsMap.has(config.breakdown)) {
    const firstVisibleDimension = (Array.from(modelFieldsMap) as [Breakdown, ModelField][]).find(
      ([propertyName, field]) => field.fieldType === ModelFieldType.DIMENSION && field.visible
    );

    if (firstVisibleDimension) {
      config.breakdown = firstVisibleDimension[0];
    } else {
      config.breakdown = Breakdown.AD_NAME;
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
    config.compareTimeRangeType = TIME_RANGE_TYPE.CUSTOM;
    config.comparePeriod = {
      start: formatISO(
        subDays(
          new Date(period?.start),
          1 + differenceInDays(new Date(period?.end), new Date(period?.start))
        ),
        {
          representation: 'date'
        }
      ),
      end: formatISO(subDays(new Date(period?.start), 1), {
        representation: 'date'
      })
    };
  } else {
    config.comparePeriod = null;
    config.compareTimeRangeType = null;
  }
};
