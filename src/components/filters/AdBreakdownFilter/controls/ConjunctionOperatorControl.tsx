import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { CONJUNCTION_OPERATORS } from '../constants';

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
