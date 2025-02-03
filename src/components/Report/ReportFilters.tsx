'use client';
import { useFlag } from '@unleash/nextjs';
import React, { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { isAIDimension, isChannelDimension, isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { MenuKey, Skeleton } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { DateRangeFilter } from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { AdAccountsCurrencySelect } from '../filters/AdAccountsCurrencySelect';

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MetricsDropdownOption[];
  loading?: boolean;
  disabled?: boolean;
}> = (props) => {
  const { model, disabled, loading = false } = props;

  const modelValue = model.modelData;
  const adsAccounts = useModelAdsAccounts(model.id);
  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(
    model.modelData.config.adsAccountIds
  );

  const {
    state,
    dateRange,
    compareDateRange,
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
    handleValuedFiltersChange,
    handleConvertToCurrency
  } = useReportFilters({ model });

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <Skeleton active={loading || !model.adsAccounts?.length} width={'196px'}>
        <AdAccountSelect
          size={'sm'}
          isStatic={Boolean(disabled)}
          adsAccounts={adsAccounts}
          tip={
            Boolean(disabled) && state?.adsAccountIds && state?.adsAccountIds?.length > 1
              ? 'This report has multiple selected ad accounts'
              : undefined
          }
          value={state.adsAccountIds}
          onChange={handleAdAccountChange}
        />
      </Skeleton>

      <Skeleton active={loading || !model.adsAccounts?.length} width={'126px'}>
        <AdAccountsCurrencySelect
          selectedAdsAccountIds={state.adsAccountIds}
          value={state.convertToCurrency}
          onChange={handleConvertToCurrency}
        />
      </Skeleton>

      <Skeleton active={loading} width={'155px'}>
        <DateRangeFilter
          isStatic={Boolean(disabled)}
          size={'sm'}
          value={dateRange}
          onChange={handleDateRangeChange}
          compareValue={compareDateRange}
        />
      </Skeleton>

      <Skeleton active={loading || isModelFieldsLoading} width={'162px'}>
        <BreakdownSelect
          size={'sm'}
          isStatic={Boolean(disabled)}
          value={state.breakdown}
          adsAccounts={model.adsAccounts}
          onChange={handleBreakdownChange}
          buttonProps={{
            'data-userflow-id': 'group-by',
            'data-testid': 'select-breakdown-dropdown'
          }}
        />
      </Skeleton>

      {state.filters?.map((filter, index) => (
        <Skeleton active={loading || isModelFieldsLoading} key={index}>
          <ValuedAdBreakdownFilter
            size={'sm'}
            index={index}
            disabled={disabled}
            adsAccounts={model.adsAccounts}
            value={filter}
            buttonClassName={
              modelValue.config.filters?.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
            }
            onChange={handleValuedFiltersChange}
            buttonProps={{
              'data-testid': `valued-filter-${index}-dropdown`
            }}
            contentItemId={model.id}
            currency={state.convertToCurrency}
          />
        </Skeleton>
      ))}

      {disabled ? null : (
        <Skeleton active={loading || isModelFieldsLoading} width={'90px'}>
          <AdBreakdownFilter
            size={'sm'}
            disabled={disabled}
            adsAccounts={model.adsAccounts}
            contentItemId={model.id}
            onChange={handleFiltersChange}
            buttonProps={{ 'data-testid': 'add-filter-dropdown' }}
            currency={state.convertToCurrency}
          />
        </Skeleton>
      )}
    </div>
  );
};

const useReportFilters = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const config = model.modelData.config;
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();
  const aiDimensionUnleashFlag = useFlag('ai-dimension');
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(config.adsAccountIds);

  const state = {
    adsAccountIds: config.adsAccountIds || model.adsAccounts?.map((acc) => acc.id),
    breakdown: config.breakdown,
    filters: config.filters,
    period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
    timeRangeType: config.timeRangeType,
    convertToCurrency: config.convertToCurrency || model.adsAccounts?.[0]?.currency
  };

  const dateRange = useMemo(
    () => ({
      period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
      timeRangeType: config.timeRangeType
    }),
    [config.period, config.timeRangeType]
  );

  const compareDateRange = useMemo(
    () => ({
      period:
        config.comparePeriod || config.compareTimeRangeType
          ? createPeriod(
              config.comparePeriod as AdBreakdownSpecsPeriod,
              config.compareTimeRangeType
            )
          : null,
      timeRangeType: config.compareTimeRangeType
    }),
    [config.comparePeriod, config.compareTimeRangeType]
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
      }
    ) => {
      model.setDateRange(
        period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
        timeRangeType,
        null,
        compare
      );
    },
    [model.setDateRange]
  );

  const handleBreakdownChange = useCallback(
    (breakdown: MenuKey) => {
      if (
        breakdown.toString().startsWith('ai') &&
        !subscription?.flags?.aiDimension &&
        !aiDimensionUnleashFlag
      ) {
        paywallTrigger(PAYWALL_TYPE.AI_DIMENSION);
        analytics.track('upgrade.paywall', {
          currentSubscription: subscription?.type,
          paywallType: PAYWALL_TYPE.AI_DIMENSION
        });

        return;
      }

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

      model.setBreakdown(breakdown as Breakdown);
    },
    [model.setBreakdown]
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

const ValuedAdBreakdownFilter: React.FC<
  Omit<AdBreakdownFilterProps, 'onChange'> & {
    index: number;
    onChange: (index: number, filter?: AdBreakdownSpecsFilter) => void;
  }
> = (props) => {
  const { index, onChange, ...rest } = props;

  const handleChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      return onChange(index, filter);
    },
    [index, onChange]
  );

  return <AdBreakdownFilter {...rest} onChange={handleChange} />;
};
