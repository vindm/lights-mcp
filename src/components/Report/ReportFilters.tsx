import React from 'react';
import { AdsAccount } from '#/src/types/Workspace';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';
import { AdBreakdownFilter } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownSelect } from '#/src/components/filters/BreakdownSelect';
import { AdAccountSelect } from '#/src/components/filters/AdAccountSelect';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { Skeleton } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const ReportFilters: React.FC<{
  model: AdBreakdownModel;
  measurementOptions?: MetricsDropdownOption[];
  adAccounts?: AdsAccount[];
  loading?: boolean;
  disabled?: boolean;
}> = (props) => {
  const { model, disabled, adAccounts, loading } = props;
  const modelValue = model.modelData;
  const [workspace] = useWorkspace();

  return (
    <div className='flex grow flex-wrap items-start gap-2'>
      <Skeleton active={loading || !(adAccounts || workspace?.adsAccount)} width={'196px'}>
        <AdAccountSelect
          size={'sm'}
          buttonProps={{ isStatic: Boolean(disabled) }}
          adAccounts={adAccounts || workspace?.adsAccount}
          value={modelValue.config.adsAccountId}
          onChange={(accountId) => model.setAdsAccountId(accountId as string)}
        />
      </Skeleton>
      <Skeleton active={loading} width={'155px'}>
        <DateRangeFilter
          size={'sm'}
          buttonProps={{ isStatic: Boolean(disabled) }}
          value={createPeriod(modelValue.config.period as AdBreakdownSpecsPeriod)}
          onChange={(val) => {
            model.setPeriod(
              val?.start ? { start: val.start.toString(), end: val.end.toString() } : val
            );
          }}
        />
      </Skeleton>

      <Skeleton active={loading} width={'162px'}>
        <BreakdownSelect
          size={'sm'}
          label='Group by'
          buttonProps={{ isStatic: Boolean(disabled) }}
          value={modelValue.config.breakdown}
          adsAccountId={modelValue.config.adsAccountId}
          onChange={(breakdown) => model.setBreakdown(breakdown as Breakdown)}
        />
      </Skeleton>

      {modelValue.config.filters.map((filter, index) => (
        <Skeleton active={loading}>
          <AdBreakdownFilter
            key={index}
            size={'sm'}
            disabled={disabled}
            adsAccountId={model.modelData.config.adsAccountId}
            value={filter}
            buttonProps={{
              className: modelValue.config.filters.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
            }}
            onChange={(filter) => {
              const nextFilters = modelValue.config.filters
                .map((f, i) => (i === index ? filter : f))
                .filter(Boolean);

              model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
            }}
          />
        </Skeleton>
      ))}
      {disabled ? null : (
        <Skeleton active={loading} width={'90px'}>
          <AdBreakdownFilter
            size={'sm'}
            disabled={disabled}
            adsAccountId={model.modelData.config.adsAccountId}
            onChange={(filter) => {
              model.setFilters(
                [...modelValue.config.filters, filter].filter(Boolean) as AdBreakdownSpecsFilter[]
              );
            }}
          />
        </Skeleton>
      )}
    </div>
  );
};
