'use client';
import { usePathname } from 'next/navigation';
import React from 'react';
import { NavButton } from '#/src/components/NavButton';

export default function MenuItem(props: {
  name: string;
  href: string;
  icon?: any;
  current?: boolean;
  innerRef?: React.Ref<any>;
}) {
  const pathname = usePathname();
  const { name, href, icon, current = pathname === href, innerRef, ...rest } = props;

  return (
    <li key={name} {...rest} ref={innerRef} style={{ margin: 0 }}>
      <NavButton
        size={'lg'}
        color={'neutral'}
        weight={'ghost'}
        isActive={current}
        noBorder
        wFull
        to={href}
        icon={icon}
      >
        <span className={'truncate'}>{name}</span>
      </NavButton>
    </li>
  );
}
