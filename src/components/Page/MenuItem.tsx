'use client';
import { BellIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React, { useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

export default function MenuItem(props: {
  name: string;
  href: string;
  icon?: any;
  current?: boolean;
  innerRef?: React.Ref<any>;
  badge?: React.ReactNode;
}) {
  const pathname = usePathname();
  const { setSidebarOpen } = useContext(LayoutContext);

  const {
    name,
    href,
    icon,
    current = pathname === href,
    innerRef,
    notification,
    badge,
    ...rest
  } = props;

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
        <div className={'flex flex-1 justify-between items-center truncate gap-2'}>
          <span className={'truncate text-sm font-medium'}>{name}</span>
          {notification || badge ? (
            <div className={'flex gap-2 items-center'}>
              {/*{notification ? <BellIcon className={'w-3 h-3 text-callout-6'} /> : null}*/}
              {notification ? <div className={'w-1.5 h-1.5 bg-callout-5 rounded-full'} /> : null}
              <div
                className={classNames(
                  'flex items-center justify-center w-4 h-4 text-gray-500',
                  'rounded-full'
                )}
              >
                {badge}
              </div>
            </div>
          ) : null}
        </div>
      </NavButton>
    </li>
  );
}
