'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useCallback, useState } from 'react';
import userflow from 'userflow.js';
import { AdsAccountConnectModals } from '#/packages/ads-account/components/AdsAccountConnectModals';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useAdAccountConnect } from '#/packages/ads-account/hooks/useAdAccountConnect';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { useCreateAdAccountsMutation } from '#/packages/workspace/queries/useCreateAdAccountsMutation';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
import { WE_STARTED_SYNCING_YOUR_DATA } from '#/src/config/userflowConfig';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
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

  const syncAdAccount = useCreateAdAccountsMutation();
  const analytics = useAnalytics();
  const handleSubmit = useCallback(async (adAccounts: WorkspaceAdAccountRequest[]) => {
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

      <AdsAccountConnectModals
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
