'use client';
import React, { useCallback } from 'react';
import { useGetAdAccounts, useSyncAdAccounts } from '#/src/api/workspace';
import Spinner from '#/packages/ui/src/components/Spinner/Spinner';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default function Page() {
  const { data, isLoading, isSuccess } = useGetAdAccounts();
  const syncAdAccount = useSyncAdAccounts();

  const formHandler = useCallback((form: any) => {
    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <div className='h-screen bg-white'>
      <PageHeader title={'Data sources'} subtitle={'Manage data sources'} />
      {isLoading && <Spinner />}
      {isSuccess && <DataSourceForm formHandler={formHandler} adAccounts={data} />}
    </div>
  );
}
