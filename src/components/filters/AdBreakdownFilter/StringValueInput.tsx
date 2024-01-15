import React from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';

export const StringValueInput: React.FC<TextInputProps> = (props) => {
  return <TextInput placeholder={''} {...props} />;
};
