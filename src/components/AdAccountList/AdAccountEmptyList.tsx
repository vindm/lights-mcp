import React from 'react';
import { QueueListIcon } from '@heroicons/react/20/solid';
import { NavButton } from '#/src/components/NavButton';

export const AdAccountEmptyList = () => {
  return (
    <div
      className={
        'flex flex-col bg-gray-50 border border-neutral-2 p-4 rounded p-6 pb-9 justify-center items-center'
      }
    >
      <QueueListIcon className={'w-16 h-16 text-neutral-3'} />
      <h1 className={'my-6 text-gray-750 text-lg'}>You haven't connected any Ad Accounts yet</h1>
      <NavButton size={'lg'} color={'secondary'} to={'/settings/datasources'}>
        Add your accounts
      </NavButton>
    </div>
  );
};
