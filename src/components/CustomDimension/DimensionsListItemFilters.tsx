import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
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
