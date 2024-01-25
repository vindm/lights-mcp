import React, { useState } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { useGetAdAccounts, useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { AdsAccount } from '#/src/types/Workspace';
import { AdAccountListItem } from './AdAccountListItem';
import { AdAccountEmptyList } from './AdAccountEmptyList';

export const AdAccountList = () => {
  const { data, isLoading } = useGetAdAccounts();
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const [pageModal, setPageModal] = useState<AdsAccount['id'] | undefined>();

  return isLoading || workAdAccountImportQuery.isLoading ? (
    <div className={'flex flex-col gap-y-3'}>
      <AdAccountListItem />
      <AdAccountListItem />
    </div>
  ) : data?.length ? (
    <div>
      <div className={'flex flex-col gap-y-2'}>
        {workAdAccountImportQuery.data?.map((adAccount) => (
          <AdAccountListItem key={adAccount.id} adAccount={adAccount} onSelect={setPageModal} />
        ))}
      </div>
      <div className={'p-4 flex items-center text-center justify-center gap-1'}>
        <InformationCircleIcon className={'w-4 h-4 text-gray-500'} />
        <p className={'text-xs text-gray-500'}>
          It can take up to 48 hours for the initial import of Facebook & Instagram data.
        </p>
      </div>
    </div>
  ) : (
    <AdAccountEmptyList />
  );
};
