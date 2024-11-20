import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { NavButton, NavButtonProps } from '#/src/components/NavButton';

export const NavBackButton: React.FC<NavButtonProps> = (props) => {
  const { children = 'Back', ...rest } = props;

  return (
    <NavButton
      size={'sm'}
      color={'secondary'}
      weight={'ghost'}
      wFull
      noBorder
      shallow
      className={'text-sm'}
      icon={ArrowLeftIcon}
      {...rest}
    >
      {children}
    </NavButton>
  );
};
