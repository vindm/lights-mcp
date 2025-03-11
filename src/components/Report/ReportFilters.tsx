'use client';

import React, { memo, useCallback } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Skeleton } from '#/packages/ui';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import DateRangeFilter from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useReportFilters } from '#/src/components/Report/useReportFilters';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { type AdBreakdownModel, type AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdAccountsCurrencySelect } from '../filters/AdAccountsCurrencySelect';

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MetricsDropdownOption[];
  loading?: boolean;
  disabled?: boolean;
}> = memo((props) => {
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
    <div className='flex grow flex-wrap max-w-full items-start gap-2'>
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
          size={'sm'}
          value={dateRange}
          onChange={handleDateRangeChange}
          compareValue={compareDateRange}
        />
      </Skeleton>

      <Skeleton active={loading || isModelFieldsLoading} width={'162px'}>
        <BreakdownSelect
          size={'sm'}
          selectionMode={'multiple'}
          isStatic={Boolean(disabled)}
          value={state.breakdowns}
          adsAccounts={model.adsAccounts}
          onChange={handleBreakdownChange}
          buttonProps={breakdownButtonProps}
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
});

export const ValuedAdBreakdownFilter: React.FC<
  Omit<AdBreakdownFilterProps, 'onChange'> & {
    index: number;
    onChange?: (index: number, filter?: AdBreakdownSpecsFilter) => void;
  }
> = memo((props) => {
  const { index, onChange, ...rest } = props;

  const handleChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      return onChange?.(index, filter);
    },
    [index, onChange]
  );

  return <AdBreakdownFilter {...rest} onChange={onChange && handleChange} />;
});

const breakdownButtonProps = {
  'data-userflow-id': 'group-by',
  'data-testid': 'select-breakdown-dropdown'
};
