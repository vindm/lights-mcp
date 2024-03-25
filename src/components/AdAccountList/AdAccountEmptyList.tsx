import { QueueListIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { NavButton } from '#/src/components/NavButton';

export const AdAccountEmptyList = (props) => {
  return (
    <div
      className={
        'flex flex-col bg-gray-50 border border-neutral-2 p-4 rounded p-6 pb-9 justify-center items-center gap-y-6'
      }
    >
      <QueueListIcon className={'w-16 h-16 text-neutral-3'} />
      <h1 className={'text-gray-750 text-lg'}>You haven't connected any Ad Accounts yet</h1>
      {props.withAddBtn ? (
        <NavButton size={'lg'} color={'secondary'} to={'/settings/datasources'}>
          Add your accounts
        </NavButton>
      ) : null}
    </div>
  );
};
