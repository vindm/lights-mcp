import { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { isAIDimension, isChannelDimension, isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { MenuKey } from '#/packages/ui';
import {
  AdBreakdownModel,
  type AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod
} from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { customSort } from '#/src/utils/custom-sort';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const useReportFilters = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const config = model.modelData.config;
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(config.adsAccountIds);

  const state = {
    adsAccountIds: config.adsAccountIds || model.adsAccounts?.map((acc) => acc.id),
    breakdowns: config.breakdowns,
    filters: config.filters,
    period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
    timeRangeType: config.timeRangeType,
    convertToCurrency: config.convertToCurrency || model.adsAccounts?.[0]?.currency
  };

  const dateRange = useMemo(
    () => ({
      period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
      timeRangeType: config.timeRangeType,
      customLast: config.customLast,
      customSince: config.customSince
    }),
    [config.period, config.timeRangeType, config.customLast, config.customSince]
  );

  const compareDateRange = useMemo(
    () => ({
      period:
        config.comparePeriod || config.compareTo
          ? createPeriod(config.comparePeriod as AdBreakdownSpecsPeriod, config.compareTo)
          : null,
      timeRangeType: config.compareTo
    }),
    [config.comparePeriod, config.compareTo]
  );

  const handleAdAccountChange = useCallback(
    (adsAccountIds: Selection) => {
      model.setAdsAccountId(Array.from(adsAccountIds) as string[]);
    },
    [model.setAdsAccountId]
  );

  const handleDateRangeChange = useCallback(
    (
      period: any,
      timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM,
      compare?: {
        period?: AdBreakdownSpecsPeriod | null;
        timeRangeType?: TIME_RANGE_TYPE | null;
      },
      customLast,
      customSince
    ) => {
      model.setDateRange(
        period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
        timeRangeType,
        null,
        compare,
        customLast,
        customSince
      );
    },
    [model.setDateRange]
  );

  const handleBreakdownChange = useCallback(
    (breakdown: MenuKey | MenuKey[]) => {
      const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);

      if (
        !subscription?.flags?.aiDimension &&
        breakdowns.some((breakdown) => breakdown.toString().startsWith('ai'))
      ) {
        paywallTrigger(PAYWALL_TYPE.AI_DIMENSION);
        analytics.track('upgrade.paywall', {
          currentSubscription: subscription?.type,
          paywallType: PAYWALL_TYPE.AI_DIMENSION
        });

        return;
      }

      breakdowns
        .filter((breakdown) => !model.modelData.config.breakdowns.includes(breakdown))
        .forEach((breakdown) => {
          const modelField = modelFieldsMap?.get(breakdown as string);

          if (modelField) {
            analytics.track('dimension.use', {
              source: 'breakdown',
              type: isCustomDimension(modelField)
                ? 'custom'
                : isAIDimension(modelField)
                  ? 'ai'
                  : isChannelDimension(modelField)
                    ? 'channel'
                    : ''
            });
          }
        });

      const finalBreakdowns = customSort(breakdowns, null, (a, b) =>
        modelFieldsMap?.get(a)?.index - modelFieldsMap?.get(b)?.index > 0 ? 1 : -1
      ) as Breakdown[];

      model.setBreakdown(finalBreakdowns);
    },
    [analytics, model, modelFieldsMap, paywallTrigger, subscription]
  );

  const handleValuedFiltersChange = useCallback(
    (index: number, filter?: AdBreakdownSpecsFilter) => {
      const nextFilters = config.filters?.map((f, i) => (i === index ? filter : f)).filter(Boolean);

      model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
    },
    [model.setFilters, config.filters]
  );

  const handleFiltersChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      const filtersUsage = filter?.conditions
        ?.map(({ propertyName }) => propertyName?.startsWith('custom'))
        ?.some(Boolean);

      if (filtersUsage) {
        analytics.track('dimension.use', { source: 'filters', type: 'custom' });
      }

      model.setFilters(
        [...(config.filters || []), filter].filter(Boolean) as AdBreakdownSpecsFilter[]
      );
    },
    [model.setFilters, config.filters, analytics]
  );

  const handleConvertToCurrency = useCallback(
    (convertToCurrency: string) => {
      model.setConvertToCurrency(convertToCurrency);
    },
    [model.setConvertToCurrency]
  );

  return {
    state,
    dateRange,
    compareDateRange,
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
    handleConvertToCurrency,
    handleValuedFiltersChange
  };
};
