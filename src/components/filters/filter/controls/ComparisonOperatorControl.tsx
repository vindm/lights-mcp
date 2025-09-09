import React, { forwardRef } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { Select, SelectOption, SelectProps } from '#/packages/ui';
import { NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from '../constants';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from '../enums';

export const BASE_STRING_COMPARISON_OPERATORS_OPTIONS: SelectProps['options'] = [
  STRING_COMPARISON.IN,
  STRING_COMPARISON.NOT_IN
].map((operator) => ({
  label: STRING_OPERATOR_LABELS[operator],
  value: operator
}));

export const STRING_COMPARISON_OPERATORS_OPTIONS: SelectProps['options'] = [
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
    adsAccountIds?: AdsAccount['id'][];
    customOperatorOptions?: SelectOption[];
  }
> = forwardRef((props, ref) => {
  const { propertyName, adsAccountIds, customOperatorOptions, ...rest } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const isMetricField =
    modelFieldsMap?.get(propertyName)?.renderFormat != FieldRenderFormat.STRING &&
    modelFieldsMap?.get(propertyName)?.renderFormat != FieldRenderFormat.URL &&
    modelFieldsMap?.get(propertyName)?.renderFormat != FieldRenderFormat.FACEBOOK_PAGE;

  const operatorOptions =
    customOperatorOptions ||
    (propertyName == Breakdown.FACEBOOK_PAGE_ID
      ? BASE_STRING_COMPARISON_OPERATORS_OPTIONS
      : isMetricField
        ? NUMBER_COMPARISON_OPERATORS_OPTIONS
        : STRING_COMPARISON_OPERATORS_OPTIONS);

  return (
    <Select
      wFull
      size={'xs'}
      color={'white'}
      weight={'outline'}
      options={operatorOptions}
      ref={ref}
      {...rest}
    />
  );
});
