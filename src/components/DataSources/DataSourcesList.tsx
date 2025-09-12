'use client';

import { AnimatePresence } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import { AdsAccountConnectModals } from '#/packages/ads-account/components/AdsAccountConnectModals';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useAdAccountConnect } from '#/packages/ads-account/hooks/useAdAccountConnect';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { DeleteDataSourceModal } from '#/src/components/DataSources/DeleteDataSourceModal';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { DataSourcesGroup } from './DataSourcesGroup';
import { FullSyncModal } from './FullSyncModal';
import { useDataSourcesSync } from './useDataSourcesSync';
import { SyncStartedModal } from '../AdAccountList/SyncStartedModal';

type GroupedAccounts = {
  [key in Platform]?: AdsAccount[];
};

const DATA_SOURCES_LIST = [Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.GOOGLE_ADS];

export const DataSourcesList = () => {
  const connectedAccounts = useWorkspace()[0]?.adsAccount;
  const isLoading = !connectedAccounts;

  const groupedAccounts: GroupedAccounts = useMemo(
    () =>
      connectedAccounts?.reduce(
        (acc: GroupedAccounts, account: AdsAccount) => ({
          ...acc,
          [account.type]: [...(acc[account.type] || []), account]
        }),
        {}
      ) || {},
    [connectedAccounts]
  );
  const [deleteModal, setDeleteModal] = useState<AdsAccount | null>(null);
  const [fullSyncModal, setFullSyncModal] = useState<AdsAccount | null>(null);
  const [syncStartedModal, setSyncStartedModal] = useState<boolean>(false);
  const { adModals, setAdModal, adCredsMap, connect, fetchedAdAccounts } = useAdAccountConnect({
    source: 'data-sources'
  });
  const { handleSubmit } = useDataSourcesSync({ setSyncStartedModal });

  return (
    <div className={'flex flex-col gap-y-2'}>
      <SyncStartedModal show={syncStartedModal} onClose={() => setSyncStartedModal(false)} />

      {deleteModal ? (
        <DeleteDataSourceModal adsAccount={deleteModal} onClose={() => setDeleteModal(null)} />
      ) : null}

      {fullSyncModal ? (
        <FullSyncModal adsAccount={fullSyncModal} onClose={() => setFullSyncModal(null)} />
      ) : null}

      <AdsAccountConnectModals
        adModals={adModals}
        adCredsMap={adCredsMap}
        setAdModal={setAdModal}
        submit={handleSubmit}
        connect={connect}
        connectedAccounts={connectedAccounts}
        fetchedAdAccounts={fetchedAdAccounts}
      />

      <AnimatePresence initial={false}>
        <div className={'flex flex-col gap-y-4'}>
          {DATA_SOURCES_LIST.map((type, index) => (
            <DataSourcesGroup
              index={index}
              key={type}
              type={type}
              group={groupedAccounts?.[type] || []}
              isLoading={isLoading}
              onConnect={connect}
              onDisconnect={setDeleteModal}
              onFullSync={setFullSyncModal}
            />
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
};
