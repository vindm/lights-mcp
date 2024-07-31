import React from 'react';
import { AccountsIllustration } from '#/src/components/AdAccountList/AccountsIllustration';
import { NavButton } from '#/src/components/NavButton';

export const OldAdAccountEmptyList = () => {
  return (
    <div
      className={
        'flex flex-col flex-wrap w-full rounded items-center justify-center gap-8 sm:gap-14 p-2 sm:p-10'
      }
    >
      <div className={'flex basis-1/3 justify-center'}>
        <AccountsIllustration width={250} />
      </div>
      <div className={'flex flex-1 flex-col space-y-4 items-center text-left max-w-[380px]'}>
        <h1 className={'text-gray-750 text-lg font-medium text-center mb-2'}>
          Get started by adding your first ad account to unlock insights into your ads data
        </h1>
        <NavButton size={'lg'} color={'secondary'} to={'/settings/datasources'} prefetch>
          Connect your Ad Accounts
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
