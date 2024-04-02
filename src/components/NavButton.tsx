import Link, { LinkProps } from 'next/link';
import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';

export const NavButton = (props: { to?: string } & ButtonProps & Omit<LinkProps, 'href'>) => {
  const { to, ...rest } = props;

  return (
    <Button
      {...rest}
      component={props.component || (to ? Link : undefined)}
      href={to || props.href}
    />
  );
};
