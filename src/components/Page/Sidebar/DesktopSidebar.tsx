'use client';
import React from 'react';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';
import { SupersidePromo } from './SupersidePromo/SupersidePromo';
import { Logo } from '../Logo/Logo';

export const DesktopSidebar: React.FC<{ from?: string; children?: React.ReactNode }> = (props) => {
  const { from, children } = props;

  return (
    <div className='flex grow flex-col overflow-y-auto bg-neutral-1'>
      {from ? (
        <div className={'mx-6 mt-10 space-y-6 mb-2'}>
          <NavBackButton to={from} />
        </div>
      ) : null}

      {children}

      <div className='mx-6 mb-4 pt-2'>
        <SupersidePromo />
      </div>
    </div>
  );
};
