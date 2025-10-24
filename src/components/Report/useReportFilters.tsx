import { useCallback, useMemo } from 'react';
import { Key } from 'react-aria-components';
import { Platform } from '#/packages/ads-account/constants/Platform';
import {
  useWorkspaceLatestSelectedAdsAccountId,
  useWorkspaceLatestSelectedAdsAccountIds
} from '#/packages/ads-account/hooks/useWorkspaceLatestSelectedAdsAccountId';
import { useAnalytics } from '#/packages/analytics';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import {
  AdBreakdownModel,
  type AdBreakdownSpecsFilter,
  AdBreakdownSpecsPeriod
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import {
  ModelField,
  isAIDimension,
  isChannelDimension,
  isCustomDimension
} from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { useAdAccountsImportStatusQuery } from '#/packages/workspace/queries/useAdAccountsImportStatusQuery';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const useReportFilters = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const config = model.modelData.config;
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const setLatestSelectedAdsAccountId = useWorkspaceLatestSelectedAdsAccountId();
  const setLatestSelectedAdsAccountIds = useWorkspaceLatestSelectedAdsAccountIds();
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(config.adsAccountIds);

  const state = useMemo(
    () => ({
      adsAccountIds: config.adsAccountIds || model.adsAccounts?.map((acc) => acc.id) || [],
      breakdowns: config.breakdowns,
      filters: config.filters,
      period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
      timeRangeType: config.timeRangeType,
      convertToCurrency: config.convertToCurrency || model.adsAccounts?.[0]?.currency
    }),
    [config, model.adsAccounts]
  );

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
    (adsAccountIds: Key[]) => {
      adsAccountIds = Array.from(adsAccountIds) as string[];

      const currentAdsAccountIds = model.modelData.config.adsAccountIds || [];
      if (
        currentAdsAccountIds.length === adsAccountIds.length &&
        currentAdsAccountIds.every((id) => adsAccountIds.includes(id)) &&
        adsAccountIds.every((id) => currentAdsAccountIds.includes(id as string))
      ) {
        return;
      }

      model.setAdsAccountId(adsAccountIds as string[]);
      setLatestSelectedAdsAccountId(adsAccountIds[0] as string);
      setLatestSelectedAdsAccountIds(adsAccountIds as string[]);

      analytics.track('ad-accounts.use', {
        isMultiple: adsAccountIds.length > 1,
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        isMeta: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.META
        ),
        isTikTok: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.TIKTOK
        ),
        isLinkedIn: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.LINKEDIN
        ),
        isGoogle: adsAccountIds.some(
          (adsAccountId) =>
            model.adsAccounts?.find((adsAccount) => adsAccount.id === adsAccountId)?.type ===
            Platform.GOOGLE_ADS
        )
      });
    },
    [model, setLatestSelectedAdsAccountId, setLatestSelectedAdsAccountIds, analytics, subscription]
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
    [model, subscription, analytics]
  );

  const handleBreakdownChange = useCallback(
    (
      breakdown: (Breakdown | Partial<CustomDimension>)[],
      opts?: { modelFieldsMap?: ModelFieldsMap }
    ) => {
      const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);

      const changedBreakdowns = breakdowns.filter(
        (breakdown) => !model.modelData.config.breakdowns.includes(breakdown)
      );

      analytics.track('dimension.use', {
        source: 'breakdown',
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        isMultipleUsed: changedBreakdowns.length > 0 && breakdowns.length > 1,
        isCustomUsed: changedBreakdowns.some((breakdown) =>
          typeof breakdown === 'string'
            ? modelFieldsMap?.has(breakdown) &&
              isCustomDimension(modelFieldsMap.get(breakdown) as ModelField)
            : Boolean(breakdown.id)
        ),
        isCompareUsed: changedBreakdowns.some(
          (breakdown) => typeof breakdown !== 'string' && !breakdown?.id
        ),
        isAIUsed: changedBreakdowns.some(
          (breakdown) =>
            typeof breakdown === 'string' &&
            modelFieldsMap?.has(breakdown) &&
            isAIDimension(modelFieldsMap.get(breakdown) as ModelField)
        ),
        isChannelUsed: changedBreakdowns.some(
          (breakdown) =>
            typeof breakdown === 'string' &&
            modelFieldsMap?.has(breakdown) &&
            isChannelDimension(modelFieldsMap.get(breakdown) as ModelField)
        ),
        type:
          changedBreakdowns.length === 1
            ? typeof changedBreakdowns[0] !== 'string'
              ? changedBreakdowns[0].id
                ? 'custom'
                : 'compare'
              : modelFieldsMap?.has(changedBreakdowns[0]) &&
                  isCustomDimension(modelFieldsMap.get(changedBreakdowns[0]) as ModelField)
                ? 'custom'
                : modelFieldsMap?.has(changedBreakdowns[0]) &&
                    isAIDimension(modelFieldsMap.get(changedBreakdowns[0]) as ModelField)
                  ? 'ai'
                  : modelFieldsMap?.has(changedBreakdowns[0]) &&
                      isChannelDimension(modelFieldsMap.get(changedBreakdowns[0]) as ModelField)
                    ? 'channel'
                    : ''
            : ''
      });

      model.setBreakdown(breakdowns, opts);
    },
    [analytics, model, subscription, modelFieldsMap]
  );

  const handleValuedFiltersChange = useCallback(
    (index: number, filter?: AdBreakdownSpecsFilter) => {
      const nextFilters = config.filters?.map((f, i) => (i === index ? filter : f)).filter(Boolean);

      model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
    },
    [model, config.filters]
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
    [model, config.filters, analytics]
  );

  const handleConvertToCurrency = useCallback(
    (convertToCurrency: string) => {
      model.setConvertToCurrency(convertToCurrency);
    },
    [model]
  );

  const { data: workAdAccountImportData } = useAdAccountsImportStatusQuery();
  const syncDates = workAdAccountImportData
    ?.filter((acc) => config.adsAccountIds?.includes(acc.id))
    .map((acc) => acc.importResult?.currentSyncDate);

  const latestSyncDate = syncDates
    ?.filter((date): date is string => date != null)
    .reduce((latest, current) => (current > latest ? current : latest), '');

  return {
    state,
    dateRange,
    compareDateRange,
    latestSyncDate,
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
    handleConvertToCurrency,
    handleValuedFiltersChange
  };
};
