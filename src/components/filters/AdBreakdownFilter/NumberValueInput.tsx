import React from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';

export const NumberValueInput: React.FC<TextInputProps> = (props) => {
  return (
    <TextInput
      type='number'
      placeholder={'0'}
      pattern='[0-9]+([\.,][0-9]+)?'
      step='0.01'
      {...props}
    />
  );
};
