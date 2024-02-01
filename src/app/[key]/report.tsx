'use client';
import React from 'react';
import { Spinner } from '#/packages/ui';
import AuthenticationLayout from '#/src/components/auth/AuthenticationLayout';
import { Report } from '#/src/components/Report/Report';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItemByPublicKey } from '#/src/types/ContentItem';

export const PublicReport = (props) => {
  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(props.params.key);

  if (isLoading) {
    return (
      <AuthenticationLayout>
        <div className='flex items-center justify-center h-48'>
          <Spinner size={'large'} />
        </div>
      </AuthenticationLayout>
    );
  }

  const { item: report, adAccount } = (data || {}) as ContentItemByPublicKey;

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  const reportData =
    !report?.specs || Array.isArray(report?.specs) ? ({} as AdBreakdownSpecs) : report?.specs;

  return (
    <div key={props.params.uuid} className='mx-auto max-w-7xl sm:px-6 lg:px-8 py-10'>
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
};
