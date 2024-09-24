import React, { forwardRef } from 'react';
import { TextInput, TextInputProps } from '#/packages/ui';

export type StringValueControlProps = TextInputProps;

export const StringValueControl: React.FC<StringValueControlProps> = forwardRef((props, ref) => {
  return <TextInput size={'xs'} placeholder={''} ref={ref} {...props} />;
});
