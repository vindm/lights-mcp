'use client';
import React from 'react';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';
import { Logo } from '../Logo/Logo';

export const DesktopSidebar: React.FC<{ from?: string; children?: React.ReactNode }> = (props) => {
  const { from, children } = props;

  return (
    <div className='flex grow flex-col overflow-y-auto bg-neutral-1 gap-y-6'>
      <div className={'mx-6 mt-10 space-y-6'}>
        <div className='flex h-6 shrink-0 items-center'>
          <Logo width={32} disableBy withLink />
        </div>
        {from ? <NavBackButton to={from} /> : null}
      </div>

      {children}
    </div>
  );
};
