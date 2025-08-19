'use client';

import React, { memo } from 'react';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { type AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Skeleton } from '#/packages/ui';
import { AdAccountsCurrencySelect } from '#/src/components/filters/AdAccountsCurrencySelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import DateRangeFilter from '#/src/components/filters/date-range/DateRangeFilter';
import { FiltersControl } from '#/src/components/filters/filter/FiltersControl';
import { useReportFilters } from '#/src/components/Report/useReportFilters';

export const CategorizationReportFilters: React.FC<{
  model: AdBreakdownModel;
  loading?: boolean;
  disabled?: boolean;
}> = memo((props) => {
  const { model, disabled, loading = false } = props;

  const { id, modelData } = model;

  const adsAccounts = useModelAdsAccounts(id);
  const { isLoading: isModelFieldsLoading } = useModelFieldsByAdsAccountIds(
    modelData.config.adsAccountIds
  );
  const {
    state,
    dateRange,
    compareDateRange,
    handleAdAccountChange,
    handleDateRangeChange,
    handleFiltersChange,
    handleValuedFiltersChange,
    handleConvertToCurrency
  } = useReportFilters({ model });

  return (
    <div className='flex items-start'>
      <div className='flex grow flex-wrap max-w-full items-start gap-2'>
        <Skeleton active={loading || !adsAccounts?.length} width={'196px'}>
          <AdAccountSelect
            size={'sm'}
            isStatic={Boolean(disabled)}
            adsAccounts={adsAccounts}
            tip={
              disabled && state?.adsAccountIds && state?.adsAccountIds?.length > 1
                ? 'This report has multiple selected ad accounts'
                : undefined
            }
            value={state.adsAccountIds}
            onChange={handleAdAccountChange}
          />
        </Skeleton>

        <Skeleton active={loading || !adsAccounts?.length} width={'126px'}>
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

        <FiltersControl
          value={state.filters}
          disabled={disabled}
          loading={loading || isModelFieldsLoading}
          adsAccounts={model.adsAccounts}
          adsAccountIds={state.adsAccountIds}
          contentItemId={id}
          convertToCurrency={state.convertToCurrency}
          onChange={handleFiltersChange}
          onValuedChange={handleValuedFiltersChange}
        />
      </div>
    </div>
  );
});
