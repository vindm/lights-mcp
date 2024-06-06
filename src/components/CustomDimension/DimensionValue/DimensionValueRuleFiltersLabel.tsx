import React from 'react';
import { classNames } from '#/packages/ui';

export const DimensionValueRuleFilterConditionLabel = (props) => {
  const { rule, className } = props;
  const { fieldLabel, operatorLabel, valuesLabel } = rule;

  return (
    <span
      className={classNames(
        'py-0.5 px-1 rounded font-medium',
        rule.startsWith('Ad name')
          ? 'bg-accent-2/25'
          : rule.startsWith('Adset name')
            ? 'bg-accent-3/25'
            : rule.startsWith('Campaign name')
              ? 'bg-accent-4/25'
              : '',
        className
      )}
    >
      {[fieldLabel, operatorLabel, valuesLabel].join(' ')}
    </span>
  );
};
