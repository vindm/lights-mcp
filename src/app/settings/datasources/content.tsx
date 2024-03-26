'use client';
import React, { useCallback } from 'react';
import { Spinner } from '#/packages/ui';
import { useSyncAdAccounts } from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import { AdAccountList } from '#/src/components/AdAccountList/AdAccountList';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';

export function PageContent() {
  const { data, isLoading, isSuccess } = useAdAccountsQuery();
  const syncAdAccount = useSyncAdAccounts();
  const analytics = useAnalytics();

  const formHandler = useCallback((form: any) => {
    if (form.adAccounts?.length) {
      analytics.track('adAccount.create');
    }

    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <div className=''>
      <PageHeader title={'Data sources'} subtitle={'Connect and manage your ad data sources'} />
      <div className={'flex min-w-full gap-4 items-start flex-wrap'}>
        <div className='flex flex-1 flex-col gap-y-2 sm:overflow-hidden sm:min-w-[640px]'>
          {isLoading && <Spinner />}
          <AdAccountList />
        </div>
        <div
          className={
            'flex flex-col bg-primary-1 p-4 rounded gap-y-4 w-full sm:w-auto sm:min-w-[350px]'
          }
        >
          <h3 className={'text-md font-medium'}>Connect ad accounts</h3>
          <p className='font-normal text-xs mr-2 mb-1'>
            Connect your accounts to perform queries in less than a second
          </p>
          {isSuccess && <DataSourceForm formHandler={formHandler} adAccounts={data} />}
        </div>
      </div>
    </div>
  );
}
