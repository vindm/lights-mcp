import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React from 'react';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Dropdown, DropdownMenu, Icon, Skeleton, classNames } from '#/packages/ui';
import { useTriggerAdAccountsJobMutation } from '#/packages/workspace/queries/useTriggerAdAccountsJobMutation';
import { DataSourceExpired } from '#/src/components/DataSources/DataSourceExpired';
import { DataSourceSynced } from '#/src/components/DataSources/DataSourceSynced';
import { DataSourceSyncing } from '#/src/components/DataSources/DataSourceSyncing';
import { Snippet } from '#/src/components/List/Snippet';
import { DataSourceVolumeSynced } from './DataSourceVolumeSynced';

export const DataSourcesListItem: React.FC<{
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
  onDisconnect?: () => void;
  onFullSync?: (adAccount: AdsAccount) => void;
}> = (props) => {
  const { adAccount, importResult, onDisconnect, onFullSync } = props;
  const { subscription } = useSubscription();
  const isAdmin = useFlag('superads.is-admin');

  const triggerJob = useTriggerAdAccountsJobMutation();
  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const dropdown = [
    isAdmin || subscription?.paid
      ? {
          id: 'sync',
          label: 'Sync now',
          disabled: triggerJob.isSuccess || triggerJob.isPending,
          onClick: () => {
            adAccount && triggerJob.mutate(adAccount);
          }
        }
      : null,
    subscription?.paid
      ? {
          id: 'full-sync',
          label: 'Full history sync',
          onClick: () => {
            if (adAccount) {
              onFullSync?.(adAccount);
            }
          }
        }
      : null,
    {
      id: 'disconnect',
      label: 'Disconnect account',
      onClick: onDisconnect
    }
  ].filter(Boolean);

  const needAttention = Boolean(adAccount?.expiredSession);

  return (
    <Snippet
      color={needAttention ? 'callout' : undefined}
      className={classNames(
        'flex flex-col md:flex-row relative',
        needAttention ? 'need-attention z-10' : '',
        props.className
      )}
    >
      <div className='flex flex-1 items-center gap-x-3 md:gap-x-4 p-4 pb-2 sm:pb-4 w-full truncate  min-w-48'>
        <Skeleton active={!adAccount}>
          <Icon icon={platform?.imgSrc} iconProps={{ className: 'w-6 h-6' }} />
        </Skeleton>
        <div className={'flex flex-col flex-1 gap-1 items-start w-full truncate'}>
          <Skeleton active={!adAccount}>
            <span className={'text-sm font-medium truncate w-full'}>
              {adAccount?.adsAccountName || 'Ad account name by company'}
            </span>
          </Skeleton>
          <Skeleton active={!adAccount}>
            <span className={'text-xs text-gray-500 font-medium truncate w-full'}>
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

      <div
        className={
          'flex mb-2 md:mb-0 flex-1 items-center gap-x-4 px-4 border-r border-r-gray-50 truncate'
        }
      >
        {adAccount?.expiredSession ? (
          <DataSourceExpired adAccount={adAccount} />
        ) : triggerJob?.isPending || (importResult && !importResult?.completed) ? (
          <DataSourceSyncing importResult={importResult} />
        ) : importResult ? (
          <DataSourceSynced adAccount={adAccount} />
        ) : (
          <div className={'w-full'}>
            <Skeleton size={'2xs'} width={'75%'} className={'max-w-[250px]'} active />
          </div>
        )}
      </div>

      <div
        className={classNames(
          'flex basis-auto sm:basis-2/5 items-center justify-between gap-x-4',
          'p-4 pt-0 md:pt-4 min-w-[300px]',
          adAccount?.expiredSession ? 'md:pl-2' : ''
        )}
      >
        <div className={'flex flex-1 md:max-w-[340px] min-h-6'}>
          <DataSourceVolumeSynced importResult={importResult} adAccount={adAccount} />
        </div>
        {dropdown.length ? (
          <div className={'shrink-0 items-center gap-x-4 justify-end hidden md:flex'}>
            <Dropdown
              size={'md'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{ noBorder: true }}
              placement={'bottom right'}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu items={dropdown} />
            </Dropdown>
          </div>
        ) : null}
      </div>
    </Snippet>
  );
};
