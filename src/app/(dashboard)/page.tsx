'use client';
import React, { useState } from 'react';
import { EllipsisHorizontalIcon, QueueListIcon } from '@heroicons/react/20/solid';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { platformOptions } from '#/src/constants/PlatformOptions';
import {
  useGetAdAccounts,
  useGetAdAccountsImportStatus,
  useTriggerAdAccountsJob
} from '#/src/api/workspace';
import { Progressbar } from '#/packages/ui/src/components/ProgressBar/Progressbar';
import { Button } from '#/packages/ui/src/components/Button';
import { Spinner } from '#/packages/ui/src/components/Spinner/Spinner';
import { PageHeader } from '#/src/components/Page/PageHeader';
import DropdownButtonsMenu from '../../../packages/ui/src/components/Dropdown/DropdownButtonsMenu';
import { Modal } from '#/packages/ui/src/components/Modal';
import { useFindPromotedPages } from '#/src/api/datamodel';
import { Skeleton } from '#/packages/ui/src/components/Skeleton/Skeleton';

function Page() {
  const { data, isLoading, isSuccess } = useGetAdAccounts();
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const [pageModal, setPageModal] = useState<string | undefined>();

  return (
    <div className={'h-screen'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <div className={'flex flex-col gap-y-4'}>
        <div className={'mt-3 flex justify-between items-center gap-x-4'}>
          <div>
            <span className='block text-gray-700 font-semibold'>Connected accounts</span>
            <p className={'text-sm font-medium text-gray-500 mt-1'}>
              Connect your accounts to perform queries in less than a second powered by our data
              platform.
            </p>
          </div>
          <Button to={'/settings/datasources'} color={'secondary'}>
            Manage your accounts
          </Button>
        </div>

        {isLoading || workAdAccountImportQuery.isLoading ? (
          <div className={'flex flex-col gap-y-3'}>
            <AdAccountItem />
            <AdAccountItem />
          </div>
        ) : data.length > 0 ? (
          <div>
            <div className={'flex flex-col gap-y-2'}>
              {workAdAccountImportQuery.data?.map((adAccount) => (
                <AdAccountItem adAccount={adAccount} setPageModal={setPageModal} />
              ))}
            </div>
            <div className={'p-4 flex items-center text-center justify-center gap-1'}>
              <InformationCircleIcon className={'w-4 h-4 text-gray-500'} />
              <p className={'text-xs text-gray-500'}>
                It can take up to 48 hours for the initial import of Facebook & Instagram data.
              </p>
            </div>
          </div>
        ) : (
          <ConnectAccount />
        )}
      </div>
    </div>
  );
}

const ConnectAccount = () => {
  return (
    <div
      className={
        'flex flex-col bg-gray-50 border border-neutral-2 p-4 rounded p-6 justify-center items-center'
      }
    >
      <QueueListIcon className={'w-16 h-16 text-neutral-3'} />
      <h1 className={'my-6 text-gray-750 text-xl'}>You haven't connected any Ad Accounts yet</h1>
      <Button size={'lg'} color={'primary'} to={'/settings/datasources'}>
        Add your accounts
      </Button>
    </div>
  );
};

export default Page;

const AdAccountItem = (props) => {
  const { adAccount, setPageModal } = props;
  const triggerJob = useTriggerAdAccountsJob();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);
  const percentage = Math.ceil(adAccount?.importResult.percentage * 100);

  const dropdown = [
    {
      key: 'page',
      label: 'See connected Facebook pages',
      onClick: () => {
        setPageModal(adAccount.id);
      }
    },
    {
      key: 'sync',
      label: 'Sync now',
      disabled: triggerJob.isSuccess || triggerJob.isLoading,
      onClick: () => {
        triggerJob.mutateAsync(adAccount);
      }
    }
  ];

  return (
    <div className={'flex flex-col rounded bg-gray-50 border border-neutral-2 p-4'}>
      <div className='flex gap-4 items-center'>
        <div className='flex-1 flex gap-4 items-center'>
          <Skeleton active={!adAccount}>
            <img className='w-6 h-6' src={platform?.imgSrc} />
          </Skeleton>
          <div className={'flex flex-col flex-1 gap-1 items-start'}>
            <Skeleton active={!adAccount}>
              <span className={'text-sm font-medium'}>
                {adAccount?.adsAccountName || 'Ad account name by company'}
              </span>
            </Skeleton>
            <Skeleton active={!adAccount}>
              <span className={'text-xs text-gray-500 font-medium'}>
                {adAccount?.adsAccountId || '356222349028771'}
              </span>
            </Skeleton>
          </div>
        </div>

        <Skeleton active={!adAccount}>
          <div className='w-72 flex gap-3 items-center'>
            <div className='text-xs text-gray-500 font-medium'>Imported {percentage}%</div>
            <Progressbar className='flex-1' percentage={percentage} />
          </div>
        </Skeleton>

        <DropdownButtonsMenu
          size={'md'}
          color={'neutral'}
          label={<EllipsisHorizontalIcon className={'h-4 w-4 flex-0'} />}
          items={dropdown}
        />
      </div>
    </div>
  );
};

function PromotedPagesModal(props) {
  const findPromotedPages = useFindPromotedPages(props.accountId);
  return (
    <Modal show={true} onClose={props.onClose}>
      <h3>Connected Facebook pages</h3>
      {findPromotedPages.isLoading && (
        <div>
          <Spinner />
        </div>
      )}
      {(findPromotedPages.data || []).map((it) => (
        <div key={it.pageId} className={'flex flex-col rounded border border-neutral-2 p-4'}>
          <div className='flex gap-2 items-center'>
            <div className='flex-1 flex gap-4 items-center'>
              <div className={'flex flex-col flex-1'}>
                <a href={it.link} target='_blank' className={'text-sm font-medium'}>
                  {it.pageName}
                </a>
                <span className={'text-xs text-gray-500'}>{it.pageId}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Modal>
  );
}
