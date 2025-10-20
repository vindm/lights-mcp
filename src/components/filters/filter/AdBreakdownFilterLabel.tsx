import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type {
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsSegmentLaunchDateWithin
} from '#/packages/model/types/AdBreakdownModel';
import { classNames } from '#/packages/ui';
import { useFilterConditionsLabels } from '#/src/components/filters/filter/useFilterConditionsLabels';
import { CUSTOM_LAST_UNIT_LABELS } from '../date-range/consts';

export const AdBreakdownFilterLabel: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccounts?: AdsAccount[];
  currency?: string;
  isDark?: boolean;
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin;
}> = (props) => {
  const { value, adsAccounts, currency, isDark, launchDateWithin } = props;

  const { operator, rules } = useFilterConditionsLabels({ value, adsAccounts, currency });

  const label = (
    <span>
      {launchDateWithin && (
        <span>
          Within last {launchDateWithin.n} {CUSTOM_LAST_UNIT_LABELS[launchDateWithin.unit]}{' '}
          {rules.length > 0 ? <FilterOperatorLabel isDark={isDark}>and </FilterOperatorLabel> : ''}
        </span>
      )}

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
              <FilterOperatorLabel isDark={isDark}> {operator} </FilterOperatorLabel>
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

const FilterOperatorLabel = ({
  isDark,
  ...props
}: {
  isDark?: boolean;
  className?: string;
  children?: React.ReactNode;
}) => (
  <span
    {...props}
    className={classNames('truncate', isDark ? 'text-gray-400' : 'text-gray-500', props.className)}
  />
);
