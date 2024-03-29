'use client';
import React from 'react';
import { DataSourceForm } from '#/src/components/DataSources/DataSourceForm';
import { DataSourcesList } from '#/src/components/DataSources/DataSourcesList';
import { PageHeader } from '#/src/components/Page/PageHeader';

export function PageContent() {
  return (
    <div>
      <PageHeader
        title={'Data sources'}
        subtitle={'Connect and manage your ad data sources to unlock insights into your ads data.'}
      />
      <div className={'flex gap-4 items-start flex-wrap'}>
        <div className='flex flex-1 flex-col gap-y-2 sm:overflow-hidden sm:min-w-[640px]'>
          <DataSourcesList />
        </div>
        {/*<div*/}
        {/*  className={*/}
        {/*    'flex flex-col bg-primary-1 p-4 rounded gap-y-4 w-full sm:w-auto sm:min-w-[350px]'*/}
        {/*  }*/}
        {/*>*/}
        {/*  <h3 className={'text-md font-medium'}>Connect ad accounts</h3>*/}
        {/*  <p className='font-normal text-xs mr-2 mb-1'>*/}
        {/*    Connect your accounts to perform queries in less than a second*/}
        {/*  </p>*/}
        {/*  <DataSourceForm />*/}
        {/*</div>*/}
      </div>
    </div>
  );
}
