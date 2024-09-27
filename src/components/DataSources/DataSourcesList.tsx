'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useCallback, useState } from 'react';
import userflow from 'userflow.js';
import { useAnalytics } from '#/packages/analytics';
import { ConnectAdAccountRequest, useCreateAdAccounts } from '#/src/api/workspace';
import { AdModals } from '#/src/components/adAccount/AdModals';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
import { WE_STARTED_SYNCING_YOUR_DATA } from '#/src/config/userflowConfig';
import { Platform } from '#/src/constants/Platform';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdAccountConnect } from '#/src/hooks/useAdAccountConnect';
import { AdsAccount } from '#/src/types/AdsAccount';
import { DataSourcesGroup } from './DataSourcesGroup';

type GroupedAccounts = {
  [key in Platform]?: AdsAccount[];
};

export const DataSourcesList = () => {
  const connectedAccounts = useWorkspace()[0]?.adsAccount;
  const isLoading = !connectedAccounts;

  const [deleteModal, setDeleteModal] = useState<AdsAccount | null>(null);

  const groupedAccounts: GroupedAccounts =
    connectedAccounts?.reduce(
      (acc: GroupedAccounts, account: AdsAccount) => ({
        ...acc,
        [account.type]: [...(acc[account.type] || []), account]
      }),
      {}
    ) || {};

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

      if (connectedAccounts?.length === 0) {
        userflow.start(WE_STARTED_SYNCING_YOUR_DATA);
      }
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

      <AnimatePresence initial={false}>
        <div className={'flex flex-col gap-y-4'}>
          {[Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.YOUTUBE].map(
            (type, index) => {
              const group = groupedAccounts?.[type] || [];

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
