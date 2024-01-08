import React from 'react';
import Link from 'next/link';
import { Button, ButtonProps } from '#/packages/ui';

export const NavButton = (props: { to?: string } & ButtonProps) => {
  const { to, ...rest } = props;

  return (
    <Button
      {...rest}
      component={props.component || (to ? Link : undefined)}
      href={to || props.href}
    />
  );
};
