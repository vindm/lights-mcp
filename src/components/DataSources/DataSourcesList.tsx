'use client';
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/20/solid';
import { motion } from 'framer-motion';
import React, { useCallback, useState } from 'react';
import { Button, Skeleton, classNames, pluralize } from '#/packages/ui';
import {
  ConnectAdAccountRequest,
  useCreateAdAccounts,
  useGetAdAccountsImportStatus
} from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import AdModals from '#/src/components/adAccount/AdModals';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
import { ListItem } from '#/src/components/List/ListItem';
import { Platform } from '#/src/constants/Platform';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/Workspace';
import { DataSourcesListItem } from './DataSourcesListItem';

export const DataSourcesList = () => {
  const { data: connectedAccounts, isLoading } = useAdAccountsQuery();
  const [deleteModal, setDeleteModal] = useState<AdsAccount | null>(null);

  const groupedAccounts = connectedAccounts?.reduce(
    (acc, account) => ({
      ...acc,
      [account.type]: [...(acc[account.type] || []), account]
    }),
    {}
  );

  const { adModals, setAdModal, adCredsMap, connect } = useAdAccountConnect({
    source: 'data-sources'
  });

  const syncAdAccount = useCreateAdAccounts();
  const analytics = useAnalytics();
  const handleSubmit = useCallback(async (adAccounts: ConnectAdAccountRequest[]) => {
    if (adAccounts?.length) {
      await syncAdAccount.mutateAsync(adAccounts);
      adAccounts.forEach((adAccount) => {
        analytics.track('adAccount.create', {
          type: adAccount.type
        });
      });
    }
  }, []);

  return (
    <div className={'flex flex-col gap-y-2'}>
      {deleteModal ? (
        <DeleteDataSourceModal adsAccount={deleteModal} onClose={() => setDeleteModal(null)} />
      ) : null}

      <AdModals
        adModals={adModals}
        adCredsMap={adCredsMap}
        setAdModal={setAdModal}
        submit={handleSubmit}
        connect={connect}
        connectedAccounts={connectedAccounts}
      />

      {[Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.YOUTUBE].map((type, index) => {
        const group = groupedAccounts?.[type];

        return (
          <DataSourcesGroup
            index={index}
            key={type}
            type={type}
            group={group}
            isLoading={isLoading}
            onConnect={connect}
            onDisconnect={setDeleteModal}
          />
        );
      })}
    </div>
  );
};

const DataSourcesGroup = (props) => {
  const { index, type, group, onConnect, onDisconnect, isLoading } = props;

  const [expanded, setExpanded] = useState(true);

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((platformOption) => platformOption.value === type);

  const accountsCount = group?.length || 0;

  return (
    <ListItem index={index} className={classNames('border rounded')}>
      <div
        className={classNames(
          'relative flex justify-between border-r border-transparent rounded-t',
          group ? 'hover:bg-gray-50' : '',
          expanded && group ? 'bg-gray-50' : ''
        )}
      >
        <div
          className={'flex flex-1 items-center  sm:gap-x-2 md:gap-x-4 py-4 px-2 sm:px-4 truncate'}
        >
          <Button
            plain
            color={'neutral'}
            weight={'inline'}
            noBorder
            clickArea
            isStatic={!group}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <div
              className={classNames(
                expanded && group ? 'mr-4 ml-3 md:ml-1 md:mr-5' : 'mr-3 md:mr-4 ml-2 md:ml-0',
                'flex items-center justify-center'
              )}
            >
              {expanded && group ? (
                <ChevronDownIcon className={'w-4 h-4'} />
              ) : (
                <img src={platform?.imgSrc} className={'w-6 h-6'} />
              )}
            </div>
            <span
              className={'text-sm text-gray-900 font-semibold text-center tracking-wider truncate'}
            >
              {platform?.label || 'placeholder'}
            </span>
          </Button>
        </div>

        <div
          className={classNames(
            'flex items-center gap-x-4 p-4 border-r border-transparent truncate w-20 sm:w-auto flex-0 sm:flex-1',
            expanded && group ? 'hidden md:inline' : ''
          )}
        >
          {expanded && group ? (
            <span className={'text-sm text-gray-500 hidden md:inline'}>Connected</span>
          ) : (
            <div className={''}>
              <Skeleton active={isLoading}>
                <div className={'sm:hidden text-gray-500 font-normal text-xs min-w-4'}>
                  <span className={'text-xs leading-3'}>{accountsCount || 0}</span>
                </div>
                <span
                  className={
                    'text-xs text-gray-500 font-medium whitespace-nowrap truncate hidden sm:inline'
                  }
                >
                  {accountsCount
                    ? `${accountsCount} ${pluralize(accountsCount, 'account')}`
                    : 'No accounts'}
                  <span className={'hidden md:inline'}> connected</span>
                </span>
              </Skeleton>
            </div>
          )}
        </div>

        <div
          className={classNames(
            'flex  items-center p-4 justify-between w-28 md:w-auto md:basis-2/5',
            expanded && group ? '' : 'pl-0'
          )}
        >
          <Skeleton active={isLoading}>
            {expanded && group ? (
              <div>
                <span className={'text-sm text-gray-500 hidden md:inline'}>Status</span>
              </div>
            ) : (
              <div />
            )}
          </Skeleton>

          <Skeleton active={isLoading}>
            {platform?.disabled ? (
              <span className={'text-xs text-gray-500 font-medium italic'}>Coming soon...</span>
            ) : (
              <Button
                color={'secondary'}
                icon={PlusIcon}
                onClick={() => onConnect(type)}
                className={'relative z-10'}
              >
                <span>
                  Add<span className={'hidden md:inline'}> account</span>
                </span>
              </Button>
            )}
          </Skeleton>
        </div>
      </div>

      {expanded && group ? (
        <div className={''}>
          {group.map((adAccount) => (
            <DataSourcesListItem
              key={adAccount.id}
              adAccount={adAccount}
              importResult={
                workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
              }
              onDisconnect={() => onDisconnect(adAccount)}
            />
          ))}
        </div>
      ) : null}
    </ListItem>
  );
};
