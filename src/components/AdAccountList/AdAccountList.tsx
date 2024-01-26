import React, { useState } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { AdsAccount } from '#/src/types/Workspace';
import { AdAccountListItem } from './AdAccountListItem';
import { AdAccountEmptyList } from './AdAccountEmptyList';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';

export const AdAccountList = () => {
  const { data, isLoading } = useAdAccountsQuery();

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const [pageModal, setPageModal] = useState<AdsAccount['id'] | undefined>();

  return isLoading || !data ? (
    <div className={'flex flex-col gap-y-2'}>
      <AdAccountListItem />
      <AdAccountListItem />
    </div>
  ) : data.length > 0 ? (
    <div>
      <div className={'flex flex-col gap-y-2'}>
        {data?.map((adAccount) => (
          <AdAccountListItem
            key={adAccount.id}
            adAccount={adAccount}
            importResult={
              workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id).importResult
            }
            onSelect={setPageModal}
          />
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
