import React from 'react';
import { TextInputProps } from '#/packages/ui';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/api/datamodel';
import { Controller } from 'react-hook-form';
import { FORMAT } from '#/src/components/metrics/utils';
import { NumberValueInput } from '#/src/components/filters/AdBreakdownFilter/NumberValueInput';
import { StringValueInput } from '#/src/components/filters/AdBreakdownFilter/StringValueInput';

export const MetricValueInput: React.FC<
  TextInputProps & {
    index: number;
    rowValue: {
      fieldName: string;
      value: any;
    };
    control: any;
    modelValue: AdBreakdownModelValue;
  }
> = (props) => {
  const { index, rowValue, modelValue, control, ...rest } = props;
  const { fieldName } = rowValue;

  const { data: modelFields, isLoading } = useModelFieldsQuery(modelValue?.adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === fieldName);
  const format = field?.renderFormat;

  if (isLoading) {
    return <div></div>;
  }

  return (
    <Controller
      name={`conditions.${index}.value`}
      control={control}
      rules={{ required: true }}
      render={({ field }) => {
        if ([FORMAT.USD, FORMAT.PERCENTAGE, FORMAT.NUMBER, FORMAT.FLOAT].includes(format)) {
          const unit = { [FORMAT.USD]: '$', [FORMAT.PERCENTAGE]: '%' }[format];

          return <NumberValueInput unit={unit} {...rest} {...field} />;
        }

        return <StringValueInput {...rest} {...field} />;
      }}
    />
  );
};
