import React, { useCallback, useMemo } from 'react';
import { AdsAccount } from '#/src/types/Workspace';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { MenuKey, Skeleton } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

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

  const {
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
          value={modelValue.config.adsAccountId}
          onChange={handleAdAccountChange}
        />
      </Skeleton>
      <Skeleton active={loading} width={'155px'}>
        <DateRangeFilter
          size={'sm'}
          isStatic={Boolean(disabled)}
          value={dateRange}
          onChange={handleDateRangeChange}
        />
      </Skeleton>

      <Skeleton active={loading} width={'162px'}>
        <BreakdownSelect
          size={'sm'}
          label='Group by'
          isStatic={Boolean(disabled)}
          value={modelValue.config.breakdown}
          adsAccountId={modelValue.config.adsAccountId}
          onChange={handleBreakdownChange}
        />
      </Skeleton>

      {modelValue.config.filters.map((filter, index) => (
        <Skeleton active={loading} key={index}>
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
        <Skeleton active={loading} width={'90px'}>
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
  const modelValue = model.modelData;

  const dateRange = useMemo(
    () => createPeriod(modelValue.config.period as AdBreakdownSpecsPeriod),
    [modelValue.config.period]
  );

  const handleAdAccountChange = useCallback(
    (accountId: MenuKey) => model.setAdsAccountId(accountId as string),
    [model.setAdsAccountId]
  );

  const handleDateRangeChange = useCallback(
    (val: any) =>
      model.setPeriod(val?.start ? { start: val.start.toString(), end: val.end.toString() } : val),
    [model.setPeriod]
  );

  const handleBreakdownChange = useCallback(
    (breakdown: MenuKey) => model.setBreakdown(breakdown as Breakdown),
    [model.setBreakdown]
  );

  const handleValuedFiltersChange = useCallback(
    (index: number, filter?: AdBreakdownSpecsFilter) => {
      const nextFilters = modelValue.config.filters
        .map((f, i) => (i === index ? filter : f))
        .filter(Boolean);

      model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
    },
    [model.setFilters, modelValue.config.filters]
  );

  const handleFiltersChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      model.setFilters(
        [...modelValue.config.filters, filter].filter(Boolean) as AdBreakdownSpecsFilter[]
      );
    },
    [model.setFilters, modelValue.config.filters]
  );

  return {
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
