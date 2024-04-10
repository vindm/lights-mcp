'use client';
import { usePathname } from 'next/navigation';
import React, { useCallback, useContext } from 'react';
import { NavButton } from '#/src/components/NavButton';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

export default function MenuItem(props: {
  name: string;
  href: string;
  icon?: any;
  current?: boolean;
  innerRef?: React.Ref<any>;
}) {
  const pathname = usePathname();
  const { setSidebarOpen } = useContext(LayoutContext);

  const { name, href, icon, current = pathname === href, innerRef, ...rest } = props;

  return (
    <li key={name} {...rest} ref={innerRef} style={{ margin: 0 }}>
      <NavButton
        size={'sm'}
        color={'neutral'}
        weight={'ghost'}
        isActive={current}
        noBorder
        wFull
        to={href}
        icon={icon}
        onClick={() => setSidebarOpen(false)}
      >
        <span className={'truncate text-sm font-medium'}>{name}</span>
      </NavButton>
    </li>
  );
}
