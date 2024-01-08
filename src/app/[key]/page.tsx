'use client';
import React from 'react';
import { useGetContentItemByPublicKey } from '#/src/api/contentItem';
import Spinner from '../../../packages/ui/src/components/Spinner/Spinner';
import { Report } from '../../components/Report/Report';

export default function PublicReportPage(props) {
  const { data, isLoading, isError, error } = useGetContentItemByPublicKey(props.params.key);

  const { item: report, adAccount } = data || {};

  if (isLoading) {
    return <Spinner />;
  }

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  const reportData = !report?.data || Array.isArray(report?.data) ? {} : report?.data;

  return (
    <div key={props.params.uuid} className='mx-auto max-w-7xl sm:px-6 lg:px-8 pt-5'>
      <h1 className='inline-block mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
        {report?.name}
      </h1>
      <div
        dangerouslySetInnerHTML={{ __html: report?.description || '' }}
        className='outline-none text-sm text-gray-500'
      />

      <Report
        id={report?.id}
        block={reportData}
        workspaceId={report?.workspaceId}
        adAccounts={[adAccount]}
        disabled={true}
      />
    </div>
  );
}
