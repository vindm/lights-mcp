'use client';
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/20/solid';
import { AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import React, { useCallback, useState } from 'react';
import { Badge, Button, Collapsible, Modal, Skeleton, classNames, pluralize } from '#/packages/ui';
import {
  ConnectAdAccountRequest,
  useCreateAdAccounts,
  useGetAdAccountsImportStatus
} from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import DabSVG from '#/src/assets/illustartions/dab.svg';
import { AdModals } from '#/src/components/adAccount/AdModals';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
import { Snippet } from '#/src/components/List/Snippet';
import {
  ChartNotReady,
  ChartNotReadyAnimation,
  ChartNotReadyBody
} from '#/src/components/visualizations/Chart/ChartNotReady';
import { Platform } from '#/src/constants/Platform';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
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

  const [firstAccModalShown, setFirstAccModalShown] = useState(true);

  const handleSubmit = useCallback(
    async (adAccounts: ConnectAdAccountRequest[]) => {
      if (adAccounts?.length) {
        const isFirst = !connectedAccounts?.length;

        await syncAdAccount.mutateAsync(adAccounts);

        adAccounts.forEach((adAccount) => {
          analytics.track('adAccount.create', {
            type: adAccount.type
          });
        });

        if (isFirst) {
          setFirstAccModalShown(true);
        }
      }
    },
    [connectedAccounts]
  );

  const { data: firstAccSync } = useGetAdAccountsImportStatus(connectedAccounts?.[0].id);

  console.log(firstAccModalShown);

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

      {firstAccModalShown && firstAccSync?.[0] ? (
        <Modal
          title={'First Ad Account Connected!'}
          type={'announcement'}
          withClose={false}
          subtitle={`You've add your first ad account.`}
          show={true}
          onClose={() => setFirstAccModalShown(false)}
          beforeHeader={
            <div className={'flex justify-center mt-8'}>
              <img src={DabSVG.src} width={100} alt={'Congrats image'} />
            </div>
          }
        >
          {/*<ChartNotReadyBody percentage={firstAccSync[0].importResult.percentage} />*/}
        </Modal>
      ) : null}

      <AnimatePresence initial={false}>
        <div className={'flex flex-col gap-y-4'}>
          {[Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.YOUTUBE].map(
            (type, index) => {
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
            }
          )}
        </div>
      </AnimatePresence>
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
    <Snippet itemID={type} index={index} className={classNames('border-none overflow-hidden')}>
      <div
        className={classNames(
          'border relative flex justify-between rounded-t rounded-b',
          group ? 'hover:bg-gray-50' : '',
          expanded && group ? 'bg-gray-50 rounded-b-none border-b-0' : ''
        )}
      >
        <div className={'flex sm:flex-1 items-center sm:gap-x-2 md:gap-x-4 py-4 px-2 md:px-4 '}>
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
            'flex items-center gap-x-4 p-4 border-r border-transparent truncate min-w-20 sm:w-auto flex-0 sm:flex-1',
            expanded && group ? 'hidden md:inline' : ''
          )}
        >
          {expanded && group ? null : (
            // <span className={'text-sm text-gray-500 max-md:hidden'}>Connected</span>
            <div className={''}>
              <Skeleton active={isLoading}>
                <span
                  className={classNames(
                    'text-xs text-gray-500 font-medium whitespace-nowrap truncate',
                    accountsCount ? '' : 'italic'
                  )}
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
            'flex  items-center p-4 justify-between w-28 md:w-auto md:basis-2/5 min-w-[330px]',
            expanded && group ? '' : 'pl-0'
          )}
        >
          <div />

          <Skeleton active={isLoading}>
            {platform?.disabled ? (
              <Badge color={'neutral'}>
                <span className={'text-xs font-medium '}>Coming soon</span>
              </Badge>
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

      <Collapsible
        id={type}
        expanded={expanded}
        className={
          '[&>*+*]:-mt-px [&>*]:rounded-none [&>*:last-child]:rounded-b [&>*:not(.need-attention)]:border-y-gray-100 [&>*:last-child:not(.need-attention)]:border-b-gray-200'
        }
      >
        <AnimatePresence initial={false}>
          {group?.map((adAccount) => (
            <DataSourcesListItem
              key={adAccount.id}
              adAccount={adAccount}
              importResult={
                workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
              }
              onDisconnect={() => onDisconnect(adAccount)}
            />
          ))}
        </AnimatePresence>
      </Collapsible>
    </Snippet>
  );
};
