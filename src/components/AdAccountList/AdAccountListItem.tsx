'use client';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React from 'react';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Dropdown, DropdownMenu, Skeleton, classNames, getIcon } from '#/packages/ui';
import { useTriggerAdAccountsJobMutation } from '#/packages/workspace/queries/useTriggerAdAccountsJobMutation';
import { DataSourceExpired } from '#/src/components/DataSources/DataSourceExpired';
import { DataSourceSynced } from '#/src/components/DataSources/DataSourceSynced';
import { DataSourceSyncing } from '#/src/components/DataSources/DataSourceSyncing';
import { Snippet } from '#/src/components/List/Snippet';
import { DataSourceVolumeSynced } from '../DataSources/DataSourceVolumeSynced';

export const AdAccountListItem: React.FC<{
  index?: number;
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
}> = (props) => {
  const { adAccount, importResult } = props;
  const triggerJob = useTriggerAdAccountsJobMutation();
  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);

  const isAdmin = useFlag('superads.is-admin');

  const dropdown = isAdmin
    ? [
        {
          items: [
            {
              id: 'sync',
              label: 'Sync now',
              disabled: triggerJob.isSuccess || triggerJob.isPending,
              onClick: () => {
                adAccount && triggerJob.mutate(adAccount);
              }
            }
          ]
        },
        {
          header: 'Temporal',
          items: [
            adAccount?.id
              ? {
                  id: 'temporal-workflow',
                  label: 'data-sync',
                  href: `https://cloud.temporal.io/namespaces/superads-production.kz9wy/workflows?query=\`WorkflowId\`+STARTS_WITH+"data-sync-${adAccount?.id}"`,
                  target: '_blank'
                }
              : null,
            importResult?.workflowId
              ? {
                  id: 'temporal-full-workflow',
                  label: 'full-data-sync',
                  href: `https://cloud.temporal.io/namespaces/superads-production.kz9wy/workflows?query=\`WorkflowId\`+STARTS_WITH+"${importResult?.workflowId}"`,
                  target: '_blank'
                }
              : null
          ].filter(Boolean)
        }
      ]
    : [];

  const icon = getIcon({
    icon: platform?.element || platform?.imgSrc,
    iconProps: {
      className: 'w-6 h-6 mx-1'
    }
  });

  return (
    <AdAccountListItemContent {...props} triggerJob={triggerJob} dropdown={dropdown} icon={icon} />
  );
};

export const AdAccountListItemContent: React.FC<{
  index?: number;
  adAccount?: AdsAccount;
  importResult?: AdsAccount['importResult'];
  triggerJob;
  dropdown;
  icon;
}> = (props) => {
  const { index, adAccount, importResult, triggerJob, dropdown, icon } = props;

  return (
    <Snippet
      index={index}
      color={adAccount?.expiredSession ? 'callout' : undefined}
      className='flex flex-col sm:flex-row gap-1 sm:gap-0 sm:items-center relative rounded'
    >
      <div
        className={
          'flex basis-1/3 min-w-[33%] gap-2 sm:gap-x-4 p-2 pt-4 sm:p-4 items-center truncate'
        }
      >
        <Skeleton active={!adAccount} className={'min-w-8 min-h-8'}>
          {icon}
        </Skeleton>
        <div className={'flex flex-col flex-1 gap-0.5 sm:gap-1 items-start truncate '}>
          <Skeleton active={!adAccount}>
            <span className={'text-sm font-medium truncate max-w-full'}>
              {adAccount?.adsAccountName || 'Ad account name by company'}
            </span>
          </Skeleton>
          <Skeleton active={!adAccount}>
            <span className={'text-xs text-gray-500 font-normal truncate max-w-full'}>
              {adAccount?.adsAccountId || '356222349028771'}
            </span>
          </Skeleton>
        </div>
        {dropdown?.length ? (
          <Skeleton active={!adAccount} size={'2xs'}>
            <Dropdown
              size={'md'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{ noBorder: true, className: 'sm:hidden' }}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu groups={dropdown} />
            </Dropdown>
          </Skeleton>
        ) : null}
      </div>

      <div className={'flex basis-1/3 flex-1 shrink-1 items-center gap-x-4 pr-4 pl-2 sm:pl-5'}>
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
          'flex min-w-[310px] basis-1/3 items-center gap-x-4 p-4 pb-2 sm:pb-4 pt-0 sm:pt-4  min-h-10',
          adAccount?.expiredSession ? 'pl-2 md:pl-6' : 'pl-2 md:pl-9'
        )}
      >
        <DataSourceVolumeSynced importResult={importResult} adAccount={adAccount} />

        {dropdown?.length ? (
          <Dropdown
            size={'md'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            buttonProps={{ noBorder: true, className: 'hidden sm:block ml-auto mr-0' }}
            icon={EllipsisHorizontalIcon}
          >
            <DropdownMenu groups={dropdown} />
          </Dropdown>
        ) : null}
      </div>
    </Snippet>
  );
};
