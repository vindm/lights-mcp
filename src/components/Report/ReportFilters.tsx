'use client';
import React, { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { isAIDimension, isChannelDimension, isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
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
    handleAdAccountChange,
    handleDateRangeChange,
    handleBreakdownChange,
    handleFiltersChange,
    handleValuedFiltersChange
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

      <Skeleton active={loading} width={'155px'}>
        <DateRangeFilter
          size={'sm'}
          value={dateRange}
          onChange={handleDateRangeChange}
          buttonProps={{
            className: 'bg-neutral-50'
          }}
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
            'data-testid': 'select-breakdown-dropdown',
            className: 'bg-neutral-50'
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
              'data-testid': `valued-filter-${index}-dropdown`,
              className: 'bg-neutral-50'
            }}
            contentItemId={model.id}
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
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(config.adsAccountIds);

  const state = {
    adsAccountIds: config.adsAccountIds || model.adsAccounts?.map((acc) => acc.id),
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
    (adsAccountIds: Selection) => {
      model.setAdsAccountId(Array.from(adsAccountIds) as string[]);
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
    (breakdown: MenuKey) => {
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
