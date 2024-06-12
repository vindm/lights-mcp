import React from 'react';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValue/DimensionValueRuleFiltersLabel';

export const DimensionsListItemFilters: React.FC<{
  filters: AdBreakdownSpecsFilter;
  adsAccountId: AdsAccount['id'];
}> = (props) => {
  const { filters, adsAccountId } = props;

  const { operator, rules, colorScale } = useFilterConditionsLabels({
    value: filters,
    adsAccountId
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
