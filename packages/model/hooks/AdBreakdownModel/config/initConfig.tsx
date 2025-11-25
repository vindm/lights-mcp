import { getLocalTimeZone, today } from '@internationalized/date';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriodFromRangeType } from '#/src/utils/date/createPeriodFromRangeType';

export const initConfig = (
  value: Partial<AdBreakdownSpecs>,
  context: InitModelContext | undefined
) => {
  const { modelFieldsMap } = context || {};
  const config = value.config || (value.config = {} as AdBreakdownSpecs['config']);

  if (!config.breakdowns) {
    config.breakdowns = [config.breakdown].filter(Boolean) as Breakdown[];
  }

  if (
    modelFieldsMap &&
    (!config.breakdowns.length ||
      config.breakdowns.some((breakdown) =>
        value?.columns?.some((col) => col.propertyName === breakdown && col.customBreakdown)
          ? false
          : !modelFieldsMap.has(breakdown) ||
            !(
              modelFieldsMap.get(breakdown)?.visible ||
              [Breakdown.CREATIVE_ID, Breakdown.AD_ID].includes(breakdown)
            )
      ))
  ) {
    const firstVisibleDimension = (Array.from(modelFieldsMap) as [Breakdown, ModelField][]).find(
      (dimension) =>
        ([Breakdown.AD_NAME, Breakdown.CREATIVE_NAME].includes(dimension[0]) ||
          dimension[1].fieldType === ModelFieldType.DIMENSION) &&
        dimension[1].visible &&
        !dimension?.[0]?.startsWith('ai')
    );

    if (modelFieldsMap.get(Breakdown.AD_NAME)) {
      config.breakdowns = [Breakdown.AD_NAME];
    } else if (firstVisibleDimension) {
      config.breakdowns = [firstVisibleDimension[0]];
    }
  }

  config.selectedRows = null;

  config.selectedVisualization = config.selectedVisualization ?? ChartType.GALLERY;

  config.filters = (config.filters || []).filter((filter) =>
    filter.conditions.every(
      (condition) => !modelFieldsMap || modelFieldsMap.has(condition.propertyName)
    )
  );

  const sort = (config.sort || []).filter(
    (field) => !modelFieldsMap || modelFieldsMap.has(field.propertyName)
  );

  config.sort = sort?.length ? sort : null;

  if (context?.reportType === ContentItemType.CATEGORIZATION_REPORT) {
    config.activeTab = config.activeTab ?? 0;
  }

  const uniqueCurrencies = [
    ...new Set(
      context?.adsAccounts
        ?.filter((account) => config.adsAccountIds?.includes(account.id))
        .map((account) => account.currency)
    )
  ];
  const preselectedCurrency = uniqueCurrencies[0];

  config.convertToCurrency =
    value?.config?.adsAccountIds?.length && value?.config?.adsAccountIds?.length > 1
      ? uniqueCurrencies.includes(config.convertToCurrency || '')
        ? config.convertToCurrency
        : preselectedCurrency
      : undefined;

  if (!config.customSince) {
    config.customSince = { start: today(getLocalTimeZone()).subtract({ days: 4 }).toString() };
  }

  if (!config.period && !config.timeRangeType) {
    config.timeRangeType = TIME_RANGE_TYPE.LAST_14_DAYS;
    config.period = null;
  } else {
    config.timeRangeType = config.timeRangeType ?? TIME_RANGE_TYPE.CUSTOM;

    if (!config.period && config.timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE) {
      config.period = {
        start: config.customSince?.start,
        end: today(getLocalTimeZone()).toString()
      };
    } else if (config.timeRangeType === TIME_RANGE_TYPE.CUSTOM_LAST) {
      config.period = createPeriodFromRangeType(config.timeRangeType, {
        customLast: config.customLast
      });
    } else {
      config.period = config.timeRangeType === TIME_RANGE_TYPE.CUSTOM ? config.period : null;
    }
  }

  if (!config.customLast) {
    config.customLast = { n: 3, unit: CUSTOM_LAST_UNIT.DAY };
  }

  const period =
    config.period ||
    createPeriodFromRangeType(config.timeRangeType, {
      customLast: config.customLast,
      customSince: config.customSince
    });

  if (config.compareTo && period) {
    config.compareTo = COMPARE_RANGE_TYPE.PREVIOUS_PERIOD;
    config.comparePeriod = createComparePeriod(period, config.compareTo);
  } else {
    if (config.comparePeriod) {
      config.comparePeriod = null;
    }

    config.compareTo = config.compareTo ?? null;
  }

  const isCategorizationReport = context?.reportType === ContentItemType.CATEGORIZATION_REPORT;

  if (isCategorizationReport) {
    const isLinkedinAds = context?.adsAccounts?.every(
      (account) => account.type === Platform.LINKEDIN
    );

    config.breakdowns = isLinkedinAds ? [Breakdown.CREATIVE_NAME] : [Breakdown.AD_NAME];
    config.selectedVisualization = config.selectedVisualization ?? ChartType.TABLE;
  }
};
