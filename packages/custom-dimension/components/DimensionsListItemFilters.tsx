import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { useFilterConditionsLabels } from '#/src/components/filters/filter/useFilterConditionsLabels';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValue/DimensionValueRuleFiltersLabel';

export const DimensionsListItemFilters: React.FC<{
  filters: AdBreakdownSpecsFilter;
  adsAccountIds: AdsAccount['id'][];
}> = (props) => {
  const { filters, adsAccountIds } = props;
  const [workspace] = useWorkspace();
  const workspaceAdsAccounts = workspace?.adsAccount;

  const adsAccounts = useWorkspaceAdsAccount(adsAccountIds) as AdsAccount[];
  const { rules, colorScale } = useFilterConditionsLabels({
    value: filters,
    adsAccounts: adsAccounts?.length ? adsAccounts : workspaceAdsAccounts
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
