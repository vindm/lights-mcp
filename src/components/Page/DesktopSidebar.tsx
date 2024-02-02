'use client';

import React from 'react';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';
import { NavButton } from '#/src/components/NavButton';
import Logo from '../../assets/logo.svg';

export const DesktopSidebar: React.FC<{ from?: string; children: React.ReactNode }> = (props) => {
  const { from, children } = props;

  return (
    <div className='flex grow flex-col overflow-y-auto bg-neutral-1 gap-y-6'>
      <div className={'mx-6 mt-10'}>
        {from ? (
          <NavButton
            size={'lg'}
            wFull
            color={'neutral'}
            weight={'ghost'}
            noBorder
            shallow
            to={from}
            icon={ArrowLeftIcon}
          >
            Back
          </NavButton>
        ) : (
          <div className='flex h-6 shrink-0 items-center'>
            <a href={'/'}>
              <img className='h-8 w-auto' src={Logo.src} alt='Your Company' />
            </a>
          </div>
        )}
      </div>

      {children}
    </div>
  );
};
