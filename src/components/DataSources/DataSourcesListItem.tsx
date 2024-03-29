import { EllipsisHorizontalIcon, SignalIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React from 'react';
import { Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { useTriggerAdAccountsJob } from '#/src/api/workspace';
import { AdAccountExpired } from '#/src/components/AdAccountList/AdAccountExpired';
import { AdAccountSynced } from '#/src/components/AdAccountList/AdAccountSynced';
import { AdAccountSyncing } from '#/src/components/AdAccountList/AdAccountSyncing';
import { DataSourceAdded } from '#/src/components/DataSources/DataSourceAdded';
import { DataSourceSynced } from '#/src/components/DataSources/DataSourceSynced';
import { Platform } from '#/src/constants/Platform';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import type { AdsAccount } from '#/src/types/Workspace';

export const DataSourcesListItem: React.FC<{
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
  onDisconnect?: () => void;
}> = (props) => {
  const { adAccount, importResult, onDisconnect } = props;

  const isAdmin = useFlag('superads.is-admin');

  const triggerJob = useTriggerAdAccountsJob();
  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const dropdown = [
    isAdmin
      ? {
          id: 'sync',
          label: 'Sync now',
          disabled: triggerJob.isSuccess || triggerJob.isPending,
          onClick: () => {
            adAccount && triggerJob.mutate(adAccount);
          }
        }
      : null,
    {
      id: 'disconnect',
      label: 'Disconnect',
      onClick: onDisconnect
    }
  ].filter(Boolean);

  return (
    <div className='flex flex-col md:flex-row relative border-t border-gray-100'>
      <div className='flex flex-1 items-center gap-x-3 md:gap-x-4 p-4 border-r border-gray-100 truncate'>
        <Skeleton active={!adAccount}>
          <img className='w-6 h-6' src={platform?.imgSrc} />
        </Skeleton>
        <div className={'flex flex-col flex-1 gap-1 items-start truncate'}>
          <Skeleton active={!adAccount}>
            <span className={'text-sm font-medium truncate w-full'}>
              {adAccount?.adsAccountName || 'Ad account name by company'}
            </span>
          </Skeleton>
          <Skeleton active={!adAccount}>
            <span className={'text-xs text-gray-500 font-medium truncate'}>
              {adAccount?.adsAccountId || '356222349028771'}
            </span>
          </Skeleton>
        </div>
        {dropdown.length ? (
          <Dropdown
            size={'md'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            buttonProps={{ noBorder: true, className: 'md:hidden' }}
            icon={EllipsisHorizontalIcon}
          >
            <DropdownMenu items={dropdown} />
          </Dropdown>
        ) : null}
      </div>

      <div className={'flex flex-1 items-center gap-x-4 px-4 border-r border-gray-100'}>
        <DataSourceAdded adAccount={adAccount} />
      </div>

      <div className={'flex basis-2/5 items-center justify-between gap-x-4 p-4'}>
        <div className={'flex flex-1 max-w-[300px]'}>
          {adAccount?.expiredSession ? (
            <AdAccountExpired adAccount={adAccount} />
          ) : triggerJob.isPending || (importResult && !importResult?.completed) ? (
            <AdAccountSyncing importResult={importResult} />
          ) : importResult ? (
            <DataSourceSynced adAccount={adAccount} sync={triggerJob.mutate} />
          ) : (
            <Skeleton size={'2xs'} width={'75%'} className={'max-w-[250px]'} active />
          )}
        </div>
        {dropdown.length ? (
          <div className={'shrink-0 items-center gap-x-4 justify-end hidden md:flex'}>
            <Dropdown
              size={'md'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{ noBorder: true }}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu items={dropdown} />
            </Dropdown>
          </div>
        ) : null}
      </div>
    </div>
  );
};
