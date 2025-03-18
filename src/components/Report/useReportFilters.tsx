import { useCallback, useMemo } from 'react';
import { LATEST_SELECTED_ADS_ACCOUNT_ID } from '#/packages/ads-account/constants/latestSelectedAdsAccountId';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { isAIDimension, isChannelDimension, isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { MenuKey, useLocalStorage } from '#/packages/ui';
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
  const [, setLatestSelectedAdsAccountId] = useLocalStorage<string | null>(
    LATEST_SELECTED_ADS_ACCOUNT_ID,
    null
  );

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
      adsAccountIds = Array.from(adsAccountIds) as string[];
      model.setAdsAccountId(adsAccountIds);
      setLatestSelectedAdsAccountId(adsAccountIds[0]);

      analytics.track('ad-accounts.use', {
        isMultiple: adsAccountIds.length > 1,
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        isMeta: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.META
        ),
        isTikTok: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.TIKTOK
        ),
        isLinkedIn: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.LINKEDIN
        ),
        isGoogle: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.GOOGLE_ADS
        )
      });
    },
    [model.setAdsAccountId, model.adsAccounts, subscription]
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

      analytics.track('date-range.use', {
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        withCompare: Boolean(compare?.timeRangeType),
        timeRangeType
      });
    },
    [model.setDateRange, subscription]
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

      const usedBreakdowns = breakdowns.filter(
        (breakdown) => !model.modelData.config.breakdowns.includes(breakdown)
      );

      analytics.track('dimension.use', {
        source: 'breakdown',
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        isMultipleUsed: usedBreakdowns.length > 1,
        isCustomUsed: usedBreakdowns.some((breakdown) =>
          isCustomDimension(modelFieldsMap?.get(breakdown as string))
        ),
        isAIUsed: usedBreakdowns.some((breakdown) =>
          isAIDimension(modelFieldsMap?.get(breakdown as string))
        ),
        isChannelUsed: usedBreakdowns.some((breakdown) =>
          isChannelDimension(modelFieldsMap?.get(breakdown as string))
        ),
        type:
          usedBreakdowns.length === 1
            ? isCustomDimension(modelFieldsMap?.get(usedBreakdowns[0] as string))
              ? 'custom'
              : isAIDimension(modelFieldsMap?.get(usedBreakdowns[0] as string))
                ? 'ai'
                : isChannelDimension(modelFieldsMap?.get(usedBreakdowns[0] as string))
                  ? 'channel'
                  : ''
            : ''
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
