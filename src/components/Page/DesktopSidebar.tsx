import React from 'react';
import Link from 'next/link';
import {ArrowLeftIcon} from '@heroicons/react/20/solid';
import Logo from '../../assets/logo.svg';

export const DesktopSidebar: React.FC<{ from?: string; children: React.ReactNode }> = (props) => {
  const { from, children } = props;

  return (
    <div className='flex grow flex-col overflow-y-auto bg-neutral-1 mr-4 gap-y-6'>
      <div className={'mx-6 mt-10'}>
        {from ? (
            <Link className='flex shrink-0 items-center hover:bg-black/5' href={from}>
            <ArrowLeftIcon className='w-4 h-4' />
            <span className='ml-1 text-sm'>Back</span>
          </Link>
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
