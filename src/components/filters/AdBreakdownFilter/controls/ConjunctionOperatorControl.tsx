import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { CONJUNCTION } from '#/src/components/filters/AdBreakdownFilter/enums';

const CONJUNCTION_OPERATORS = [
  { label: 'and', value: CONJUNCTION.AND },
  { label: 'or', value: CONJUNCTION.OR }
];

export const ConjunctionOperatorControl: React.FC<Omit<SelectProps, 'options'>> = (props) => {
  return (
    <Select
      size={'xs'}
      color={'tertiary'}
      className='min-w-max'
      options={CONJUNCTION_OPERATORS}
      {...props}
    />
  );
};
