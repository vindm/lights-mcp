import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type {
  AdBreakdownModel,
  AdBreakdownSpecsFilter
} from '#/packages/model/types/AdBreakdownModel';
import { Skeleton } from '#/packages/ui';
import { AdBreakdownFilter } from '#/src/components/filters/filter/AdBreakdownFilter';
import { ValuedAdBreakdownFilter } from '#/src/components/filters/filter/ValuedAdBreakdownFilter';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

export const FiltersControl: React.FC<{
  contentItemId: AdBreakdownModel['id'];
  adsAccounts: AdBreakdownModel['adsAccounts'];
  value: AdBreakdownSpecsFilter[];
  adsAccountIds: AdsAccount['id'][];
  measurementOptions?: MetricsDropdownOption[];
  loading?: boolean;
  disabled?: boolean;
  convertToCurrency?: string;
  onChange: (value?: AdBreakdownSpecsFilter) => void;
  onValuedChange: (index: number, value?: AdBreakdownSpecsFilter) => void;
}> = (props) => {
  const {
    contentItemId,
    value,
    loading,
    disabled,
    adsAccounts,
    convertToCurrency,
    onChange,
    onValuedChange
  } = props;

  return (
    <>
      {value?.map((filter, index) => (
        <Skeleton active={loading} key={index}>
          <ValuedAdBreakdownFilter
            size={'sm'}
            index={index}
            disabled={disabled}
            adsAccounts={adsAccounts}
            value={filter}
            prefix={index === 0 ? 'Filter by:' : ''}
            buttonClassName={value?.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'}
            onChange={onValuedChange}
            buttonProps={{ 'data-testid': `valued-filter-${index}-dropdown` }}
            contentItemId={contentItemId}
            currency={convertToCurrency}
          />
        </Skeleton>
      ))}
      {disabled ? null : (
        <Skeleton active={loading} width={'90px'}>
          <AdBreakdownFilter
            size={'sm'}
            disabled={disabled}
            adsAccounts={adsAccounts}
            contentItemId={contentItemId}
            onChange={onChange}
            buttonProps={{ 'data-testid': 'add-filter-dropdown' }}
            currency={convertToCurrency}
          />
        </Skeleton>
      )}
    </>
  );
};
