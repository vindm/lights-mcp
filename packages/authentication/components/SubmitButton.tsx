import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';

export const SubmitButton = (props: ButtonProps) => (
  <Button
    size='lg'
    color='primary'
    type='submit'
    wFull
    justify='center'
    flex={true}
    className={'mt-2 rounded-full'}
    {...props}
  />
);
