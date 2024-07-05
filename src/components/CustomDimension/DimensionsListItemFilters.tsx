import React from 'react';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValue/DimensionValueRuleFiltersLabel';

export const DimensionsListItemFilters: React.FC<{
  filters: AdBreakdownSpecsFilter;
  adsAccountId: AdsAccount['id'];
}> = (props) => {
  const { filters, adsAccountId } = props;

  const adsAccount = useWorkspaceAdsAccount(adsAccountId) as AdsAccount;
  const { rules, colorScale } = useFilterConditionsLabels({
    value: filters,
    adsAccount
  });

  return (
    <span className={'truncate'}>
      {rules.map((rule, i) => (
        <span key={i} className={'space-x-1 '}>
          <DimensionValueRuleFilterConditionLabel
            rule={rule}
            colorScale={colorScale}
            className={''}
          />
        </span>
      ))}
    </span>
  );
};
