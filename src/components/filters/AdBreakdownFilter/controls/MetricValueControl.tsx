import React from 'react';
import { TextInputProps } from '#/packages/ui';
import { NumericValueControl } from './NumericValueControl';
import { StringValueControl } from './StringValueControl';
import { NUMERIC_FORMATS } from '../constants';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

const UNITS = {
  [FieldRenderFormat.USD]: '$',
  [FieldRenderFormat.PERCENTAGE]: '%'
};

export const MetricValueControl: React.FC<
  TextInputProps & {
    propertyName: string;
    modelValue: AdBreakdownSpecs;
  }
> = (props) => {
  const { propertyName, modelValue, ...rest } = props;

  const { data: modelFields, isLoading } = useModelFieldsQuery(modelValue?.config.adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (isLoading) {
    return <div></div>;
  }

  if (NUMERIC_FORMATS.includes(format)) {
    const unit = UNITS[format as FieldRenderFormat.USD | FieldRenderFormat.PERCENTAGE];

    return <NumericValueControl unit={unit} {...rest} />;
  }

  return <StringValueControl {...rest} />;
};
