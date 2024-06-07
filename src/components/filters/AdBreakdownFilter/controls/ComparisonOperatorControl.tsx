import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { getDimensionFields } from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { useModelFields } from '#/src/hooks/AdBreakdownModel/useModel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdsAccount } from '#/src/types/Workspace';
import { NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from '../constants';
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
    propertyName: string;
    adsAccountId: AdsAccount['id'];
  }
> = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  const { modelFields } = useModelFields(adsAccountId);

  const isMetricField =
    getDimensionFields(modelFields).find((field) => field.propertyName != propertyName)
      ?.renderFormat != 'STRING';

  const operatorOptions =
    propertyName == Breakdown.FACEBOOK_PAGE_ID
      ? BASE_STRING_COMPARISON_OPERATORS_OPTIONS
      : isMetricField
        ? NUMBER_COMPARISON_OPERATORS_OPTIONS
        : STRING_COMPARISON_OPERATORS_OPTIONS;

  return <Select wFull size={'xs'} color={'tertiary'} options={operatorOptions} {...rest} />;
};
