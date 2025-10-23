'use client';

import React, { memo } from 'react';
import type { Key } from 'react-aria-components';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import {
  type AdBreakdownModel,
  type AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Skeleton } from '#/packages/ui';
import { AdAccountsCurrencySelect } from '#/src/components/filters/AdAccountsCurrencySelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import DateRangeFilter from '#/src/components/filters/date-range/DateRangeFilter';
import type {
  DateRangeFilterValue,
  DateRangeFilterValueOnChange
} from '#/src/components/filters/date-range/types';
import { FiltersControl } from '#/src/components/filters/filter/FiltersControl';
import { UpliftOptimizeForSelect } from './UpliftOptimizeForSelect';
import { UpliftMetric } from '../queries/useUpliftMetricsQuery';

export const UpliftReportFilters: React.FC<{
  model: AdBreakdownModel;
  upliftMetrics?: UpliftMetric[];
  loading?: boolean;
  disabled?: boolean;
  adsAccountIds: string[];
  onAdsAccountChange: (ids: string[]) => void;
  convertToCurrency?: string;
  onConvertToCurrency: (currency: string) => void;
  optimizeFor?: string;
  onOptimizeForChange: (metric: string) => void;
  filters: AdBreakdownSpecsFilter[];
  onAddFilter: (filter?: AdBreakdownSpecsFilter) => void;
  onValuedFilterChange: (index: number, filter?: AdBreakdownSpecsFilter) => void;
  dateRange: DateRangeFilterValue;
  onDateRangeChange: DateRangeFilterValueOnChange;
}> = memo((props) => {
  const {
    model,
    upliftMetrics,
    disabled,
    loading = false,
    adsAccountIds,
    onAdsAccountChange,
    convertToCurrency,
    onConvertToCurrency,
    optimizeFor,
    onOptimizeForChange,
    filters,
    onAddFilter,
    onValuedFilterChange,
    dateRange,
    onDateRangeChange
  } = props;

  const { id } = model;

  const adsAccounts = useModelAdsAccounts(id);
  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(adsAccountIds);

  return (
    <div className='flex items-start'>
      <div className='flex grow flex-wrap max-w-full items-start gap-2'>
        <Skeleton active={loading || !adsAccounts?.length} width={'196px'}>
          <AdAccountSelect
            size={'sm'}
            isStatic={Boolean(disabled)}
            adsAccounts={adsAccounts}
            tip={
              disabled && adsAccountIds && adsAccountIds?.length > 1
                ? 'This report has multiple selected ad accounts'
                : undefined
            }
            value={adsAccountIds}
            onChange={onAdsAccountChange as unknown as (value: Key[]) => void}
          />
        </Skeleton>

        <Skeleton active={loading || !adsAccounts?.length} width={'126px'}>
          <AdAccountsCurrencySelect
            selectedAdsAccountIds={adsAccountIds}
            value={convertToCurrency}
            onChange={onConvertToCurrency}
          />
        </Skeleton>

        <UpliftOptimizeForSelect
          metrics={upliftMetrics}
          value={optimizeFor}
          onChange={onOptimizeForChange}
        />

        <Skeleton active={loading} width={'155px'}>
          <DateRangeFilter size={'sm'} value={dateRange} onChange={onDateRangeChange} />
        </Skeleton>

        <FiltersControl
          value={filters}
          disabled={disabled}
          loading={isModelFieldsLoading}
          adsAccounts={model.adsAccounts}
          adsAccountIds={adsAccountIds}
          contentItemId={id}
          convertToCurrency={convertToCurrency}
          onChange={onAddFilter}
          onValuedChange={onValuedFilterChange}
        />
      </div>
    </div>
  );
});
