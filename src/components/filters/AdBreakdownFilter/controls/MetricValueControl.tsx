import React from 'react';
import { TextInputProps } from '#/packages/ui';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/api/datamodel';
import { FORMAT } from '#/src/components/metrics/utils';
import { NumericValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/NumericValueControl';
import { StringValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/StringValueControl';

const UNITS = {
  [FORMAT.USD]: '$',
  [FORMAT.PERCENTAGE]: '%'
};

const NUMERIC_FORMATS = [FORMAT.USD, FORMAT.PERCENTAGE, FORMAT.NUMBER, FORMAT.FLOAT];

export const MetricValueControl: React.FC<
  TextInputProps & {
    fieldName: string;
    modelValue: AdBreakdownModelValue;
  }
> = (props) => {
  const { fieldName, modelValue, ...rest } = props;

  const { data: modelFields, isLoading } = useModelFieldsQuery(modelValue?.adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === fieldName);
  const format = field?.renderFormat as FORMAT;

  if (isLoading) {
    return <div></div>;
  }

  if (NUMERIC_FORMATS.includes(format)) {
    const unit = UNITS[format];

    return <NumericValueControl unit={unit} {...rest} />;
  }

  return <StringValueControl {...rest} />;
};
