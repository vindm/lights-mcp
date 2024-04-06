import { InformationCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { AdAccountListItem } from './AdAccountListItem';

export const AdAccountListLoader = () => (
  <div className={'flex flex-col gap-y-2'}>
    <AdAccountListItem />
    <AdAccountListItem />
  </div>
);

export const AdAccountList: React.FC<{ isLoading?: boolean }> = (props) => {
  const { isLoading } = props;
  const { data, isLoading: isAdAccountsLading } = useAdAccountsQuery();

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();

  return isLoading || isAdAccountsLading ? (
    <AdAccountListLoader />
  ) : (
    <div>
      <div className={'flex flex-col gap-y-2'}>
        {data?.map((adAccount) => (
          <AdAccountListItem
            key={adAccount.id}
            adAccount={adAccount}
            importResult={
              workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
            }
          />
        ))}
      </div>
      <div className={'p-4 flex items-center text-center justify-center gap-2'}>
        <InformationCircleIcon className={'w-4 h-4 text-gray-500'} />
        <p className={'text-xs text-gray-500'}>
          It can take up to 48 hours for the initial import of Facebook & Instagram data.
        </p>
      </div>
    </div>
  );
};
