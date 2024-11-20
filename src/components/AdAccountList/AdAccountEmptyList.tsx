import { PlusIcon } from '@heroicons/react/20/solid';
import { SignalIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { NavButton } from '#/src/components/NavButton';

export const OldAdAccountEmptyList = () => {
  return (
    <div
      className={
        'flex flex-col flex-wrap w-full rounded items-center justify-center gap-8 sm:gap-14 p-2 sm:p-10'
      }
    >
      <div className={'flex flex-1 flex-col space-y-4 items-center text-left max-w-[600px]'}>
        <div className={'flex items-center justify-center bg-secondary-100 rounded-full p-7'}>
          <SignalIcon className={'w-7 h-7 text-secondary-500'} />
        </div>
        <div>
          <h1 className={'text-gray-750 text-xl font-medium text-center'}>
            Connect your first account
          </h1>
          <h2 className={'text-gray-500 text-sm font-normal text-center mb-2'}>
            Get started by adding your first ad account to unlock insights into your ads data
          </h2>
        </div>
        <NavButton
          color={'primary'}
          size={'md'}
          to={'/settings/datasources'}
          prefetch
          icon={PlusIcon}
        >
          Connect ad accounts
        </NavButton>
        <NavButton
          size={'lg'}
          color={'neutral'}
          weight={'ghost'}
          to={'/settings/members'}
          className={'text-gray-500'}
          prefetch
        >
          Or invite a team member to help
        </NavButton>
      </div>
    </div>
  );
};
