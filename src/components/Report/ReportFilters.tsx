import React from 'react';
import { MeasurementOption } from '#/src/api/datamodel';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { AdsAccount } from '#/src/types/Workspace';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import AdBreakdownFilter from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MeasurementOption[];
  adAccounts?: AdsAccount[];
  loading?: boolean;
  disabled?: boolean;
}> = (props) => {
  const { model, disabled, adAccounts } = props;
  const modelValue = model.modelData;

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <AdAccountSelect
        size={'sm'}
        buttonProps={{ isStatic: Boolean(disabled) }}
        adAccounts={adAccounts}
        value={modelValue.adsAccountId}
        onChange={(accountId) => model.setAdsAccountId(accountId as string)}
      />
      <DateRangeFilter
        size={'sm'}
        buttonProps={{ isStatic: Boolean(disabled) }}
        value={modelValue.period}
        onChange={model.setPeriod}
      />
      <BreakdownSelect
        size={'sm'}
        label='Group by'
        buttonProps={{ isStatic: Boolean(disabled) }}
        value={modelValue.breakdown}
        onChange={(breakdown) => model.setBreakdown(breakdown as string)}
      />
      {disabled ? null : (
        <AdBreakdownFilter
          size={'sm'}
          disabled={disabled}
          modelValue={modelValue}
          value={modelValue.filters}
          onChange={model.setFilters}
        />
      )}
    </div>
  );
};
