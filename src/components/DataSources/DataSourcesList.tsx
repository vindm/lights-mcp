import { ChevronDownIcon, ChevronRightIcon, PlusIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useState } from 'react';
import { Button, classNames, pluralize } from '#/packages/ui';
import {
  ConnectAdAccountRequest,
  useCreateAdAccounts,
  useGetAdAccountsImportStatus
} from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import AdModals from '#/src/components/adAccount/AdModals';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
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

  return isLoading || !connectedAccounts ? (
    <div className={'flex flex-col gap-y-2'}>
      <DataSourcesListItem />
      <DataSourcesListItem />
    </div>
  ) : (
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

      {[Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.YOUTUBE].map((type) => {
        const group = groupedAccounts?.[type];

        return (
          <DataSourcesGroup
            key={type}
            type={type}
            group={group}
            onConnect={connect}
            onDisconnect={setDeleteModal}
          />
        );
      })}
    </div>
  );
};

const DataSourcesGroup = (props) => {
  const { type, group, onConnect, onDisconnect } = props;

  const [expanded, setExpanded] = useState(true);

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  const platformOptions = usePlatformOptions();
  const platform = platformOptions.find((platformOption) => platformOption.value === type);

  const accountsCount = group?.length || 0;

  return (
    <div className={classNames('border rounded')}>
      <div
        className={classNames(
          'relative flex justify-between border-r border-transparent rounded-t',
          group ? 'hover:bg-gray-50' : '',
          expanded && group ? 'bg-gray-50' : ''
        )}
      >
        <div className={'flex flex-1 items-center gap-x-2 md:gap-x-4 p-4 truncate'}>
          <Button
            plain
            color={'neutral'}
            weight={'inline'}
            noBorder
            clickArea
            isStatic={!group}
            className={'mx-1'}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded && group ? (
              <ChevronDownIcon className={'w-4 h-4 ml-1 mr-5 md:mr-6'} />
            ) : (
              <img src={platform?.imgSrc} className={'w-6 h-6 ml-1 mr-4'} />
            )}
            <span
              className={'text-sm text-gray-900 font-semibold text-center tracking-wider truncate'}
            >
              {platform.label}
            </span>
          </Button>
        </div>

        <div
          className={classNames(
            'flex flex-1 items-center gap-x-4 p-4 border-r border-transparent truncate',
            expanded && group ? 'hidden md:inline' : ''
          )}
        >
          {expanded && group ? (
            <span className={'text-sm text-gray-500 hidden md:inline'}>Connected</span>
          ) : (
            <span className={'text-xs text-gray-500 font-medium whitespace-nowrap truncate'}>
              {accountsCount
                ? `${accountsCount} ${pluralize(accountsCount, 'account')}`
                : 'No accounts'}
              <span className={'hidden md:inline'}> connected</span>
            </span>
          )}
        </div>

        <div
          className={classNames(
            'flex  items-center p-4 justify-between w-28 md:w-auto md:basis-2/5',
            expanded && group ? '' : 'pl-0'
          )}
        >
          {expanded && group ? (
            <div>
              <span className={'text-sm text-gray-500 hidden md:inline'}>Status</span>
            </div>
          ) : (
            <div />
          )}

          {platform.disabled ? (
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
    </div>
  );
};
