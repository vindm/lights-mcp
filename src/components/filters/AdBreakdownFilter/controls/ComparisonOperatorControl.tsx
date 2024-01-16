import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import {
  BREAKDOWN_FIELDS,
  NUMERIC_OPERATOR_LABELS,
  NUMERIC_OPERATOR_MATH_LABELS,
  STRING_OPERATOR_LABELS
} from '../constants';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from '../enums';

const BASE_STRING_COMPARISON_OPERATORS_OPTIONS: SelectProps['options'] = [
  STRING_COMPARISON.EQUALS,
  STRING_COMPARISON.NOT_EQUALS
].map((operator) => ({
  label: STRING_OPERATOR_LABELS[operator],
  value: operator
}));

const STRING_COMPARISON_OPERATORS_OPTIONS: SelectProps['options'] = [
  ...BASE_STRING_COMPARISON_OPERATORS_OPTIONS,
  ...[STRING_COMPARISON.CONTAINS, STRING_COMPARISON.NOT_CONTAINS].map((operator) => ({
    label: STRING_OPERATOR_LABELS[operator],
    value: operator
  }))
];

const NUMBER_COMPARISON_OPERATORS_OPTIONS: SelectProps['options'] = [
  NUMERIC_COMPARISON.EQUALS,
  NUMERIC_COMPARISON.GREATER_THAN,
  NUMERIC_COMPARISON.GREATER_THAN_EQUAL,
  NUMERIC_COMPARISON.LESS_THAN,
  NUMERIC_COMPARISON.LESS_THAN_EQUAL
].map((operator) => ({ label: NUMERIC_OPERATOR_MATH_LABELS[operator], value: operator }));

export const ComparisonOperatorControl: React.FC<
  Omit<SelectProps, 'options'> & {
    fieldName: string;
  }
> = (props) => {
  const { fieldName, ...rest } = props;

  const isMetricField = !BREAKDOWN_FIELDS.includes(fieldName as Breakdown);

  const operatorOptions =
    fieldName == Breakdown.FACEBOOK_PAGE_ID
      ? BASE_STRING_COMPARISON_OPERATORS_OPTIONS
      : isMetricField
        ? NUMBER_COMPARISON_OPERATORS_OPTIONS
        : STRING_COMPARISON_OPERATORS_OPTIONS;

  return <Select wFull size={'xs'} color={'tertiary'} options={operatorOptions} {...rest} />;
};
