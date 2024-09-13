import React, { forwardRef } from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = forwardRef((props, ref) => {
  return <TextInput size={'xs'} placeholder={''} ref={ref} {...props} />;
});

// Value can be returned as an array also, however, that can be implemented with
// autocomplete better.
export const parseStringValue = (value: AdBreakdownSpecsFilterCondition['value']) =>
  typeof value === 'string' && value.includes(',')
    ? value.split(',').map((item: string) => item.trim())
    : value;
