import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import { GoogleLoginIcon } from '#/packages/ui/src/icons/GoogleLoginIcon';

export const GoogleButton = (props: ButtonProps) => (
  <Button
    color={'neutral'}
    weight={'outline'}
    size='xl'
    wFull
    flex
    icon={GoogleLoginIcon}
    {...props}
  >
    {props.children || <div className={'w-full text-center -ml-8'}>Continue with Google</div>}
  </Button>
);
