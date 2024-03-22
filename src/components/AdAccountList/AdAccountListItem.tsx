import React from 'react';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { useTriggerAdAccountsJob } from '#/src/api/workspace';
import { Platform } from '#/src/constants/Platform';
import type { AdsAccount } from '#/src/types/Workspace';
import { AdAccountSyncing } from '#/src/components/AdAccountList/AdAccountSyncing';
import { AdAccountSynced } from '#/src/components/AdAccountList/AdAccountSynced';
import { AdAccountExpired } from '#/src/components/AdAccountList/AdAccountExpired';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

export const AdAccountListItem: React.FC<{
  adAccount?: AdsAccount;
  onSelect?: (id: AdsAccount['id']) => void;
}> = (props) => {
  const { adAccount } = props;

  if (!adAccount || adAccount?.type === Platform.META) {
    return <MetaAdAccountListItem {...props} />;
  }
};

export const MetaAdAccountListItem: React.FC<{
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
  onSelect?: (id: AdsAccount['id']) => void;
}> = (props) => {
  const { adAccount, importResult, onSelect } = props;
  const triggerJob = useTriggerAdAccountsJob();
  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const dropdown = [
    {
      id: 'page',
      label: 'See connected Facebook pages',
      onClick: () => {
        adAccount && onSelect?.(adAccount?.id);
      }
    },
    {
      id: 'sync',
      label: 'Sync now',
      disabled: triggerJob.isSuccess || triggerJob.isPending,
      onClick: () => {
        adAccount && triggerJob.mutate(adAccount);
      }
    }
  ];

  return (
    <div className='flex flex-col sm:flex-row gap-x-8 sm:items-center relative rounded border border-black/10'>
      <div className='flex-1 flex gap-x-4 p-4 items-center'>
        <Skeleton active={!adAccount}>
          <img className='w-6 h-6 mx-1' src={platform?.imgSrc} />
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
      </div>

      <div className={'flex w-full sm:w-1/3 min-w-[370px] items-center gap-x-4 pr-4 pl-6 sm:pl-9'}>
        {adAccount?.expiredSession ? (
          <AdAccountExpired adAccount={adAccount} />
        ) : triggerJob.isPending || (importResult && !importResult?.completed) ? (
          <AdAccountSyncing importResult={importResult} />
        ) : (
          <AdAccountSynced adAccount={adAccount} sync={triggerJob.mutate} />
        )}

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
      </div>
    </div>
  );
};
