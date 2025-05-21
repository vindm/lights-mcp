import React from 'react';
import { classNames } from '#/packages/ui';

export const DimensionValueRuleFilterConditionLabel = (props) => {
  const { rule, colorScale, className } = props;
  const { fieldLabel, operatorLabel, valuesLabel } = rule;

  const color = colorScale(fieldLabel) || 'gray-100';

  return (
    <span className={classNames('py-0.5 px-1 rounded font-medium', `bg-${color}`, className)}>
      {[fieldLabel, operatorLabel, valuesLabel].join(' ')}
    </span>
  );
};
