'use client';
import React from 'react';
import { LinkLogo } from '#/src/components/Page/Logo/LinkLogo';
import { NavBackButton } from '#/src/components/Page/Sidebar/BackButton';

export const DesktopSidebar: React.FC<{ from?: string; children?: React.ReactNode }> = (props) => {
  const { from, children } = props;

  return (
    <div className='flex grow flex-col overflow-y-auto bg-neutral-1 gap-y-6'>
      <div className={'mx-6 mt-10'}>
        {from ? (
          <NavBackButton to={from} />
        ) : (
          <div className='flex h-6 shrink-0 items-center'>
            <LinkLogo width={32} />
          </div>
        )}
      </div>

      {children}
    </div>
  );
};
