import React from 'react';
import { AdsAccount } from '#/src/types/Workspace';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { useFilterConditionsLabels } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilterLabel';
import { DimensionValueRuleFilterConditionLabel } from './DimensionValue/DimensionValueRuleFiltersLabel';

export const DimensionsListItemFilters: React.FC<{
  filters: AdBreakdownSpecsFilter;
  adsAccountId: AdsAccount['id'];
}> = (props) => {
  const { filters, adsAccountId } = props;

  const { operator, rules } = useFilterConditionsLabels({ value: filters, adsAccountId });

  return (
    <span className={'truncate'}>
      {rules.map((rule, i) => (
        <span key={i} className={'space-x-1 '}>
          {i === 0 ? 'Where' : ` ${operator}`}{' '}
          <DimensionValueRuleFilterConditionLabel rule={rule} className={''} />
        </span>
      ))}
    </span>
  );
};
