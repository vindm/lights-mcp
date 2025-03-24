import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { LOGICAL_OPERATOR } from '#/src/components/filters/filter/enums';

const CONJUNCTION_OPERATORS = [
  { label: 'and', value: LOGICAL_OPERATOR.AND },
  { label: 'or', value: LOGICAL_OPERATOR.OR }
];

export const ConjunctionOperatorControl: React.FC<Omit<SelectProps, 'options'>> = (props) => {
  return (
    <Select
      size={'xs'}
      color={'white'}
      weight={'outline'}
      className='min-w-max'
      options={CONJUNCTION_OPERATORS}
      {...props}
    />
  );
};
