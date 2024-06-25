import React, { useCallback, useMemo, useState, useTransition } from 'react';
import { MenuKey, Skeleton } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import DateRangeFilter from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelFields } from '#/src/hooks/useModelFields';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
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
          adsAccountId={modelValue.config.adsAccountId}
          onChange={handleBreakdownChange}
        />
      </Skeleton>

      {state.filters.map((filter, index) => (
        <Skeleton active={loading || isModelFieldsLoading} key={index}>
          <ValuedAdBreakdownFilter
            size={'sm'}
            index={index}
            disabled={disabled}
            adsAccountId={model.modelData.config.adsAccountId}
            value={filter}
            buttonClassName={
              modelValue.config.filters.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
            }
            onChange={handleValuedFiltersChange}
          />
        </Skeleton>
      ))}
      {disabled ? null : (
        <Skeleton active={loading || isModelFieldsLoading} width={'90px'}>
          <AdBreakdownFilter
            size={'sm'}
            disabled={disabled}
            adsAccountId={model.modelData.config.adsAccountId}
            onChange={handleFiltersChange}
          />
        </Skeleton>
      )}
    </div>
  );
};

const useReportFilters = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const config = model.modelData.config;

  const [_, startTransition] = useTransition();

  const [state, setState] = useState(() => ({
    adsAccountId: config.adsAccountId,
    breakdown: config.breakdown,
    filters: config.filters,
    period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
    timeRangeType: config.timeRangeType
  }));

  const dateRange = useMemo(
    () => ({
      period: createPeriod(config.period as AdBreakdownSpecsPeriod, config.timeRangeType),
      timeRangeType: config.timeRangeType
    }),
    [config.period, config.timeRangeType]
  );

  const handleAdAccountChange = useCallback(
    (adsAccountId: MenuKey) => {
      setState((prev) => ({ ...prev, adsAccountId: adsAccountId as string }));
      startTransition(() => model.setAdsAccountId(adsAccountId as string));
    },
    [model.setAdsAccountId]
  );

  const handleDateRangeChange = useCallback(
    (period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) => {
      console.log('setDateRange');

      setState((prev) => ({
        ...prev,
        period: period?.start
          ? { start: period.start.toString(), end: period.end.toString() }
          : period,
        timeRangeType
      }));

      startTransition(() =>
        model.setDateRange(
          period?.start ? { start: period.start.toString(), end: period.end.toString() } : period,
          timeRangeType
        )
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
      const nextFilters = config.filters.map((f, i) => (i === index ? filter : f)).filter(Boolean);

      model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
    },
    [model.setFilters, config.filters]
  );

  const handleFiltersChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      model.setFilters([...config.filters, filter].filter(Boolean) as AdBreakdownSpecsFilter[]);
    },
    [model.setFilters, config.filters]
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
