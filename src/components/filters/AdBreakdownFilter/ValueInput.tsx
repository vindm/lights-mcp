import React from 'react';
import { Controller } from 'react-hook-form';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { filedItems } from './constants';
import { FacebookPageValueInput } from './FacebookPageValueInput';
import { StringValueInput } from './StringValueInput';
import { MetricValueInput } from './MetricValueInput';

export const ValueInput: React.FC<{
  index: number;
  rowValue: {
    fieldName: string;
    value: any;
  };
  control: any;
  register: any;
  modelValue: AdBreakdownModelValue;
}> = (props) => {
  const { index, rowValue, modelValue, control, register, ...rest } = props;
  const { fieldName } = rowValue;

  if (fieldName === Breakdown.FACEBOOK_PAGE_ID) {
    return (
      <FacebookPageValueInput {...rest} index={index} control={control} modelValue={modelValue} />
    );
  }

  if (filedItems.some((field) => field.value === fieldName)) {
    return (
      <Controller
        name={`conditions.${index}.value`}
        control={control}
        rules={{ required: true }}
        render={({ field }) => <StringValueInput {...rest} {...field} />}
      />
    );
  }

  return (
    <MetricValueInput
      {...rest}
      index={index}
      rowValue={rowValue}
      control={control}
      modelValue={modelValue}
    />
  );
};
