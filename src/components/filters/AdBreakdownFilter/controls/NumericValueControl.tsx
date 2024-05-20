import React from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';
import { FieldRenderFormat } from '#/src/types/ModelField';

const UNITS = {
  [FieldRenderFormat.USD]: '$'
};

export type NumericValueControlProps = TextInputProps & {
  format: FieldRenderFormat;
  input?: (value: any) => TextInputProps['value'];
  output?: (e: React.SyntheticEvent) => any;
};

export const NumericValueControl: React.FC<NumericValueControlProps> = (props) => {
  const {
    format,
    unit = UNITS[format as FieldRenderFormat.USD],
    control,
    rules,
    currency,
    ...rest
  } = props;

  return (
    <TextInput
      size={'xs'}
      type='number'
      placeholder={'0'}
      pattern='[0-9]+([\.,][0-9]+)?'
      step='0.01'
      unit={unit}
      className={'min-w-20'}
      {...rest}
    />
  );
};
