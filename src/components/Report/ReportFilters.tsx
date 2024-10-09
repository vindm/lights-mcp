'use client';
import React, { useCallback, useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import { MenuKey, Skeleton } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { DateRangeFilter } from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AdBreakdownSpecsProvider } from '#/src/context/adBreakdownSpecs';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MetricsDropdownOption[];
  adAccounts?: AdsAccount[];
  loading?: boolean;
  disabled?: boolean;
}> = (props) => {
  const { model, disabled, adAccounts, loading = false } = props;

  const modelValue = model.modelData;
  const [workspace] = useWorkspace();
  const { isLoading: isModelFieldsLoading } = useModelFields(model.modelData.config.adsAccountId);

  const {
    state,
    dateRange,
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
    handleValuedFiltersChange
  } = useReportFilters({ model });

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <Skeleton active={loading || !(adAccounts || workspace?.adsAccount)} width={'196px'}>
        <AdAccountSelect
          size={'sm'}
          isStatic={Boolean(disabled)}
          adAccounts={adAccounts || workspace?.adsAccount}
          value={state.adsAccountId}
          onChange={handleAdAccountChange}
        />
      </Skeleton>

      <Skeleton active={loading} width={'155px'}>
        <DateRangeFilter size={'sm'} value={dateRange} onChange={handleDateRangeChange} />
      </Skeleton>

      <Skeleton active={loading || isModelFieldsLoading} width={'162px'}>
        <BreakdownSelect
          size={'sm'}
          label='Group by'
          isStatic={Boolean(disabled)}
          value={state.breakdown}
          adsAccount={model.adsAccount}
          onChange={handleBreakdownChange}
          buttonProps={{
            'data-userflow-id': 'group-by',
            'data-testid': 'select-breakdown-dropdown'
          }}
        />
      </Skeleton>

      <AdBreakdownSpecsProvider value={modelValue}>
        {state.filters?.map((filter, index) => (
          <Skeleton active={loading || isModelFieldsLoading} key={index}>
            <ValuedAdBreakdownFilter
              size={'sm'}
              index={index}
              disabled={disabled}
              adsAccount={model.adsAccount}
              value={filter}
              buttonClassName={
                modelValue.config.filters?.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
              }
              onChange={handleValuedFiltersChange}
              buttonProps={{ 'data-testid': `valued-filter-${index}-dropdown` }}
              contentItemId={model.id}
            />
          </Skeleton>
        ))}

        {disabled ? null : (
          <Skeleton active={loading || isModelFieldsLoading} width={'90px'}>
            <AdBreakdownFilter
              size={'sm'}
              disabled={disabled}
              adsAccount={model.adsAccount}
              contentItemId={model.id}
              onChange={handleFiltersChange}
              buttonProps={{ 'data-testid': 'add-filter-dropdown' }}
            />
          </Skeleton>
        )}
      </AdBreakdownSpecsProvider>
    </div>
  );
};

const useReportFilters = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const config = model.modelData.config;
  const analytics = useAnalytics();

  const state = {
    adsAccountId: config.adsAccountId || model.adsAccount?.id,
    breakdown: config.breakdown,
    filters: config.filters,
    period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
    timeRangeType: config.timeRangeType
  };

  const dateRange = useMemo(
    () => ({
      period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
      timeRangeType: config.timeRangeType
    }),
    [config.period, config.timeRangeType]
  );

  const handleAdAccountChange = useCallback(
    (adsAccountId: MenuKey) => {
      model.setAdsAccountId(adsAccountId as string);
    },
    [model.setAdsAccountId]
  );

  const handleDateRangeChange = useCallback(
    (period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) => {
      model.setDateRange(
        period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
        timeRangeType
      );
    },
    [model.setDateRange]
  );

  const handleBreakdownChange = useCallback(
    (breakdown: MenuKey) => model.setBreakdown(breakdown as Breakdown),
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
        analytics.track('customMetric.use');
      }

      model.setFilters(
        [...(config.filters || []), filter].filter(Boolean) as AdBreakdownSpecsFilter[]
      );
    },
    [model.setFilters, config.filters, analytics]
  );

  return {
    state,
    dateRange,
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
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
