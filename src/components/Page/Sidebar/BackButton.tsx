import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { NavButton, NavButtonProps } from '#/src/components/NavButton';

export const NavBackButton: React.FC<NavButtonProps> = (props) => {
  const { children = 'Back', ...rest } = props;

  return (
    <NavButton
      size={'lg'}
      wFull
      color={'neutral'}
      weight={'ghost'}
      noBorder
      shallow
      icon={ArrowLeftIcon}
      {...rest}
    >
      {children}
    </NavButton>
  );
};
