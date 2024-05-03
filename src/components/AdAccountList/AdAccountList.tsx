import { InformationCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Alert } from '#/packages/ui';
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
        {data?.map((adAccount, index) => (
          <AdAccountListItem
            index={index}
            key={adAccount.id}
            adAccount={adAccount}
            importResult={
              workAdAccountImportQuery.data?.find((acc) => adAccount.id === acc.id)?.importResult
            }
          />
        ))}
      </div>
      <div className={'flex justify-center mt-2'}>
        <Alert symbol={InformationCircleIcon} color={'neutral'} weight={'ghost'} size={'sm'}>
          It can take up to 48 hours for the initial import of ad account data.
        </Alert>
      </div>
    </div>
  );
};
