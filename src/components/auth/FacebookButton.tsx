import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import FbLoginIcon from '#/src/components/FbLoginIcon';

export const FacebookButton = (props: ButtonProps) => (
  <Button
    className='bg-[#1877F2] text-white'
    size='xl'
    wFull
    flex
    justify={'center'}
    icon={FbLoginIcon}
    {...props}
  />
);
