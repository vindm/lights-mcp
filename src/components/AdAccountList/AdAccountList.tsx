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
      <div className={'flex justify-center'}>
        <div
          className={
            'basis-1/3 min-w-fit p-4 flex items-center gap-3 sm:gap-3 bg-callout-1 border border-callout-2 sm:bg-transparent sm:border-0 mt-4 sm:px-8 px-5 rounded'
          }
        >
          <InformationCircleIcon className={'w-4 h-4 text-gray-500 shrink-0'} />
          <p className={'text-xs text-gray-500'}>
            It can take up to 48 hours for the initial import of ad account data.
          </p>
        </div>
      </div>
    </div>
  );
};
