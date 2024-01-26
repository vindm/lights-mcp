import React from 'react';
import { TextInputProps } from '#/packages/ui';
import { NumericValueControl } from './NumericValueControl';
import { StringValueControl } from './StringValueControl';
import { NUMERIC_FORMATS } from '../constants';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

const UNITS = {
  [FieldRenderFormat.USD]: '$',
  [FieldRenderFormat.PERCENTAGE]: '%'
};

export const MetricValueControl: React.FC<
  TextInputProps & {
    fieldName: string;
    modelValue: AdBreakdownModelValue;
  }
> = (props) => {
  const { fieldName, modelValue, ...rest } = props;

  const { data: modelFields, isLoading } = useModelFieldsQuery(modelValue?.adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === fieldName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (isLoading) {
    return <div></div>;
  }

  if (NUMERIC_FORMATS.includes(format)) {
    const unit = UNITS[format];

    return <NumericValueControl unit={unit} {...rest} />;
  }

  return <StringValueControl {...rest} />;
};
