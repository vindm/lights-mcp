'use client';
import { useCallback } from 'react';
import { useGetAdAccounts, useSyncAdAccounts } from '#/src/api/workspace';
import Loader from '#/src/components/Loader';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';

export default function Page() {
  const { data, isLoading, isSuccess } = useGetAdAccounts();
  const syncAdAccount = useSyncAdAccounts();

  const formHandler = useCallback((form: any) => {
    console.log('FORm:', form);
    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <div className='h-screen bg-white'>
      <h1 className='w-full mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl'>
        Data sources
      </h1>
      <div className='text-sm text-gray-700 mb-2'>Manage data sources</div>
      {isLoading && <Loader />}
      {isSuccess && <DataSourceForm formHandler={formHandler} adAccounts={data} />}
    </div>
  );
}
