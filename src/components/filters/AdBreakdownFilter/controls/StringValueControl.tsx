import React from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = (props) => {
  return <TextInput size={'xs'} placeholder={''} {...props} />;
};
