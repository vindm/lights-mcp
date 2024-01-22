import React from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';

export const NumericValueControl: React.FC<TextInputProps> = (props) => {
  return (
    <TextInput
      size={'xs'}
      type='number'
      placeholder={'0'}
      pattern='[0-9]+([\.,][0-9]+)?'
      step='0.01'
      {...props}
    />
  );
};
