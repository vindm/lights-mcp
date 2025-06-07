import Link, { LinkProps } from 'next/link';
import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import { useNavigationDefender } from '#/src/libs/session/enhancers/NavigationDefender';

export interface NavButtonProps
  extends ButtonProps,
    Omit<LinkProps, 'href' | 'onClick' | 'onNavigate'> {
  to?: string;
}

export const NavButton: React.FC<NavButtonProps> = (props) => {
  const { to, onNavigate: originalOnNavigate, ...rest } = props;
  const { isBlocked, promptForNavigation } = useNavigationDefender();

  return (
    <Button
      {...rest}
      component={props.component || (to ? Link : undefined)}
      href={to || props.href}
      onNavigate={(e) => {
        if (originalOnNavigate) {
          originalOnNavigate(e);
          if (e.defaultPrevented) {
            return;
          }
        }

        if (to && isBlocked) {
          e.preventDefault();
          promptForNavigation(to);
        }
      }}
    />
  );
};
