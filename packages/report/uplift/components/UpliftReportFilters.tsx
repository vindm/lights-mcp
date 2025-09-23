'use client';

import React, { memo } from 'react';
import type { Key } from 'react-aria-components';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import {
  type AdBreakdownModel,
  type AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Select, Skeleton } from '#/packages/ui';
import { AdAccountsCurrencySelect } from '#/src/components/filters/AdAccountsCurrencySelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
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
  timeRange: 'LAST_THREE_MONTHS' | 'LAST_TWO_MONTHS' | 'LAST_MONTH';
  onTimeRangeChange: (range: 'LAST_THREE_MONTHS' | 'LAST_TWO_MONTHS' | 'LAST_MONTH') => void;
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
    timeRange,
    onTimeRangeChange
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

        <Skeleton active={loading} width={'180px'}>
          <Select
            label={'Date range:'}
            options={[
              { id: 'LAST_THREE_MONTHS', label: 'Last 3 months', value: 'LAST_THREE_MONTHS' },
              { id: 'LAST_TWO_MONTHS', label: 'Last 2 months', value: 'LAST_TWO_MONTHS' },
              { id: 'LAST_MONTH', label: 'Last month', value: 'LAST_MONTH' }
            ]}
            value={timeRange}
            onChange={(key) => onTimeRangeChange(String(key) as typeof timeRange)}
            color={'white'}
            size={'sm'}
            weight={'outline'}
          />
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
