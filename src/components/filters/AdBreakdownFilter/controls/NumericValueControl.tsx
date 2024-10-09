import React, { forwardRef } from 'react';
import { AdsAccountData } from '#/packages/ads-account/components/AdsAccountsTable';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { TextInput, TextInputProps } from '#/packages/ui';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

const UNITS = {
  [FieldRenderFormat.USD]: '$'
};

export type NumericValueControlProps = TextInputProps & {
  format: FieldRenderFormat;
  currency?: AdsAccountData['currency'];
};

export const NumericValueControl: React.FC<NumericValueControlProps> = forwardRef((props, ref) => {
  const { format, unit = UNITS[format as FieldRenderFormat.USD], ...rest } = props;

  return (
    <TextInput
      size={'small'}
      type='number'
      placeholder={'0'}
      pattern='[0-9]+([\.,][0-9]+)?'
      step='0.01'
      unit={unit}
      className={'min-w-20'}
      ref={ref}
      {...rest}
    />
  );
});
