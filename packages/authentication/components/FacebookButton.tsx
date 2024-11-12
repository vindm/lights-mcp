import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import FbLoginIcon from '#/packages/ui/src/icons/FbLoginIcon';

export const FacebookButton = (props: ButtonProps) => (
  <Button color={'neutral'} weight={'outline'} size='xl' wFull flex icon={FbLoginIcon} {...props}>
    {props.children || <div className={'w-full text-center -ml-8'}>Continue with Facebook</div>}
  </Button>
);
