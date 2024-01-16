import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import {
  BASE_STRING_OPERATORS,
  filedItems,
  NUMBER_OPERATORS,
  STRING_OPERATORS
} from '../constants';

export const ComparisonOperatorControl: React.FC<
  Omit<SelectProps, 'options'> & {
    fieldName: string;
  }
> = (props) => {
  const { fieldName, ...rest } = props;

  const isMetricField = !filedItems.some((item) => item.value === fieldName);

  const operatorOptions =
    fieldName == Breakdown.FACEBOOK_PAGE_ID
      ? BASE_STRING_OPERATORS
      : isMetricField
        ? NUMBER_OPERATORS
        : STRING_OPERATORS;

  return <Select wFull size={'xs'} color={'tertiary'} options={operatorOptions} {...rest} />;
};
