import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React from 'react';
import { Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { useTriggerAdAccountsJob } from '#/src/api/workspace';
import { AdAccountReportsDropdown } from '#/src/components/AdAccountList/AdAccountReportsDropdown';
import { DataSourceExpired } from '#/src/components/DataSources/DataSourceExpired';
import { DataSourceSynced } from '#/src/components/DataSources/DataSourceSynced';
import { DataSourceSyncing } from '#/src/components/DataSources/DataSourceSyncing';
import { ListItem } from '#/src/components/List/ListItem';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import type { AdsAccount } from '#/src/types/Workspace';

export const AdAccountListItem: React.FC<{
  index?: number;
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
}> = (props) => {
  const { index, adAccount, importResult } = props;
  const triggerJob = useTriggerAdAccountsJob();
  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const isAdmin = useFlag('superads.is-admin');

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
      : null
  ].filter(Boolean);

  return (
    <ListItem
      index={index}
      className='flex flex-col sm:flex-row sm:items-center relative rounded border border-black/10'
    >
      <div className='flex basis-1/3 min-w-[33%] gap-2 sm:gap-x-4 p-2 pt-4 sm:p-4 items-center truncate'>
        <Skeleton active={!adAccount}>
          <img className='w-6 h-6 mx-1' src={platform?.imgSrc} />
        </Skeleton>
        <div className={'flex flex-col flex-1 gap-0.5 sm:gap-1 items-start truncate '}>
          <Skeleton active={!adAccount}>
            <span className={'text-sm font-semibold truncate max-w-full'}>
              {adAccount?.adsAccountName || 'Ad account name by company'}
            </span>
          </Skeleton>
          <Skeleton active={!adAccount}>
            <span className={'text-xs text-gray-500 font-medium truncate max-w-full'}>
              {adAccount?.adsAccountId || '356222349028771'}
            </span>
          </Skeleton>
        </div>
        {dropdown.length ? (
          <Skeleton active={!adAccount} size={'2xs'}>
            <Dropdown
              size={'md'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{ noBorder: true, className: 'sm:hidden' }}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu items={dropdown} />
            </Dropdown>
          </Skeleton>
        ) : null}
      </div>

      <div className={'flex basis-1/3 flex-1 shrink-1 items-center gap-x-4 pr-4 pl-2 sm:pl-5'}>
        <AdAccountReportsDropdown adAccount={adAccount} isLoading={!adAccount} />
      </div>

      <div
        className={
          'flex min-w-[320px] basis-1/3 items-center gap-x-4 p-4 pb-2 sm:pb-4 pt-0 sm:pt-4 pl-5 md:pl-9 min-h-10'
        }
      >
        {adAccount?.expiredSession ? (
          <DataSourceExpired adAccount={adAccount} />
        ) : triggerJob.isPending || (importResult && !importResult?.completed) ? (
          <DataSourceSyncing importResult={importResult} />
        ) : importResult ? (
          <DataSourceSynced adAccount={adAccount} />
        ) : (
          <div className={'w-full'}>
            <Skeleton size={'2xs'} width={'75%'} className={'max-w-[250px]'} active />
          </div>
        )}

        {dropdown.length ? (
          <Dropdown
            size={'md'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            buttonProps={{ noBorder: true, className: 'hidden sm:block' }}
            icon={EllipsisHorizontalIcon}
          >
            <DropdownMenu items={dropdown} />
          </Dropdown>
        ) : null}
      </div>
    </ListItem>
  );
};
