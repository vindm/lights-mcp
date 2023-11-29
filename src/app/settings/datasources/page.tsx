'use client';
import React, { useCallback } from 'react';
import { useGetAdAccounts, useSyncAdAccounts } from '#/src/api/workspace';
import Loader from '#/src/components/Loader';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function Page() {
  const { data, isLoading, isSuccess } = useGetAdAccounts();
  const syncAdAccount = useSyncAdAccounts();

  const formHandler = useCallback((form: any) => {
    console.log('FORm:', form);
    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <div className='h-screen bg-white'>
      <PageHeader title={'Data sources'} subtitle={'Manage data sources'} />
      {isLoading && <Loader />}
      {isSuccess && <DataSourceForm formHandler={formHandler} adAccounts={data} />}
    </div>
  );
}
