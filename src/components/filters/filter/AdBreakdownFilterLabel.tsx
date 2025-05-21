import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { classNames } from '#/packages/ui';
import { useFilterConditionsLabels } from '#/src/components/filters/filter/useFilterConditionsLabels';

export const AdBreakdownFilterLabel: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccounts?: AdsAccount[];
  currency?: string;
  isDark?: boolean;
}> = (props) => {
  const { value, adsAccounts, currency, isDark } = props;

  const { operator, rules } = useFilterConditionsLabels({ value, adsAccounts, currency });

  const label = (
    <span>
      {rules.map((rule, i) => {
        const { fieldLabel, operatorLabel, valuesLabel } = rule;

        return (
          <React.Fragment key={i}>
            <span>
              {fieldLabel}{' '}
              {operatorLabel && valuesLabel === null ? (
                <FilterOperatorLabel isDark={isDark}>{operatorLabel}</FilterOperatorLabel>
              ) : (
                <>
                  <FilterOperatorLabel isDark={isDark}>{operatorLabel}</FilterOperatorLabel>{' '}
                  {valuesLabel}
                </>
              )}
            </span>
            {i !== rules.length - 1 ? (
              <FilterOperatorLabel isDark={isDark}>, {operator} </FilterOperatorLabel>
            ) : (
              ''
            )}
          </React.Fragment>
        );
      })}
    </span>
  );

  return label;
};

const FilterOperatorLabel = ({ isDark, ...props }) => (
  <span
    {...props}
    className={classNames('truncate', isDark ? 'text-gray-400' : 'text-gray-500', props.className)}
  />
);
