'use client';
import React from 'react';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import { AuthLoading } from '#/src/components/auth/AuthenticationLayout';
import { Report } from '#/src/components/Report/Report';

export const PublicReport = (props: { params: { key: ContentItem['publicKey'] } }) => {
  const publicKey = props.params.key;

  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(publicKey);

  if (isLoading) {
    return <AuthLoading />;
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
    <div key={publicKey} className='mx-auto max-w-7xl sm:px-6 lg:px-8 py-10'>
      <h1 className='inline-block mb-4 bg-transparent text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
        {report?.name}
      </h1>
      <div
        dangerouslySetInnerHTML={{ __html: report?.description || '' }}
        className='outline-none text-sm text-gray-500'
      />

      <Report id={publicKey} block={reportData} adAccounts={[adAccount]} disabled={true} />
    </div>
  );
};
