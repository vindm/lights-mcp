'use client';
import React, { useCallback } from 'react';
import { RocketLaunchIcon, QueueListIcon } from '@heroicons/react/20/solid';
import Link from 'next/link';
import { platformOptions } from '#/src/constants/PlatformOptions';
import { useGetAdAccounts, useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { Alert } from '#/src/components/Alert';
import { Progressbar } from '#/src/components/Progressbar';
import Button from '#/src/components/Button';
import Loader from '#/src/components/Loader';

function Page() {
  const { data, isLoading, isSuccess } = useGetAdAccounts();

  if (isLoading) {
    return (
      <div className={'h-screen flex justify-center'}>
        <Loader />
      </div>
    );
  }

  return (
    <div className={'h-screen'}>
      <div className={'flex items-center gap-x-6 mb-4'}>
        <h1 className='w-full bg-transparent text-2xl font-bold leading-none tracking-tight text-black md:text-3xl lg:text-4xl'>
          Home
        </h1>
      </div>
      <p className='text-sm text-gray-500 max-w-[75%]'>
        Welcome to Superads, simple and powerful ad analytics that helps everyone make better
        decisions.
      </p>
      {/*<p className='text-sm text-gray-750 mt-6'>Get started by creating a report!</p>*/}
      {isLoading ? (
        <div className={'h-screen flex justify-center'}>
          <Loader />
        </div>
      ) : isSuccess && data.length > 0 ? (
        <ConnectedAccounts />
      ) : (
        <ConnectAccount />
      )}
    </div>
  );
}

const ConnectAccount = () => {
  return (
    <div className={'mt-6'}>
      <span className='block mb-3 text-gray-750 font-medium'>Connected Ad Accounts</span>
      <div
        className={
          'flex flex-col border border-neutral-2 p-4 rounded p-6 justify-center items-center'
        }
      >
        <QueueListIcon className={'w-16 h-16 text-neutral-3'} />
        <h1 className={'my-6 text-gray-750'}>You haven't connected any Ad Accounts yet</h1>
        <Button component={Link} size={'lg'} color={'primary'} href={'/settings/datasources'}>
          Manage your Ad Accounts
        </Button>
      </div>
    </div>
  );
};

const ConnectedAccounts = () => {
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  return (
    <div>
      <div className='my-6'>
        <Alert symbol={RocketLaunchIcon}>
          It can take up to 48 hours for the initial import of Facebook & Instagram data, but once
          they are loaded in you will be able to perform queries in less than a second powered by
          our data platform
        </Alert>
      </div>
      <span className='block mb-3 text-gray-750 font-medium'>Connected Ad Accounts</span>
      <div>
        {workAdAccountImportQuery.isLoading && (
          <div>
            <Loader />
          </div>
        )}
        {workAdAccountImportQuery.data?.map((adAccount) => {
          const platform = platformOptions.find((it) => it.value == adAccount.type);
          const percentage = Math.ceil(adAccount.importResult.percentage * 100);

          return (
            <div
              key={adAccount.id}
              className='flex rounded border border-neutral-2 py-4 px-4 gap-2 items-center'
            >
              <div className='flex-1 flex gap-4 items-center'>
                <img className='w-6 h-6' src={platform!.imgSrc} />
                <div className={'flex flex-1 items-center gap-2'}>
                  <span className={'text-sm font-medium'}>{adAccount.adsAccountName}</span>
                  <span className={'text-xs text-gray-500'}>{adAccount.adsAccountId}</span>
                </div>
              </div>
              <div className='w-72 flex gap-3 items-center'>
                <div className='text-sm text-gray-550'>Imported {percentage}%</div>
                <Progressbar className='flex-1' percentage={percentage} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
