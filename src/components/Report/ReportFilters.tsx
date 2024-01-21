import React from 'react';
import { MeasurementOption } from '#/src/api/datamodel';
import { AdsAccount } from '#/src/types/Workspace';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import { AdBreakdownFilter } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import { BreakdownFilter } from '#/src/types/BreakdownFilter';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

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
      {disabled
        ? null
        : modelValue.filters.map((filter, index) => (
            <AdBreakdownFilter
              key={index}
              size={'sm'}
              disabled={disabled}
              modelValue={modelValue}
              value={filter}
              buttonProps={{
                className: modelValue.filters.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
              }}
              onChange={(filter) => {
                const nextFilters = modelValue.filters
                  .map((f, i) => (i === index ? filter : f))
                  .filter(Boolean);

                model.setFilters(nextFilters as BreakdownFilter[]);
              }}
            />
          ))}
      {disabled ? null : (
        <AdBreakdownFilter
          size={'sm'}
          disabled={disabled}
          modelValue={modelValue}
          onChange={(filter) => {
            model.setFilters([...modelValue.filters, filter].filter(Boolean) as BreakdownFilter[]);
          }}
        />
      )}
    </div>
  );
};
