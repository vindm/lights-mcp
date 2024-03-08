'use client';
import React from 'react';
import { RelativeTimeStamp } from '#/packages/ui';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import { AuthLoading } from '#/src/components/auth/AuthenticationLayout';
import { Report } from '#/src/components/Report/Report';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';

export const PublicReport = (props: { params: { key: ContentItem['publicKey'] } }) => {
  const publicKey = props.params.key as string;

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

  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  return (
    <PageMain key={publicKey} className='mx-auto max-w-7xl'>
      <PageHeader
        title={report?.name}
        subtitle={
          <div
            dangerouslySetInnerHTML={{ __html: report?.description || '' }}
            className='outline-none text-sm text-gray-500'
          />
        }
        actions={
          <div className={'flex gap-x-4 items-center whitespace-nowrap'}>
            <span className='text-xs text-gray-500 font-medium cursor-default'>
              {updatedAt ? (
                <>
                  Edited{' '}
                  <RelativeTimeStamp format={'helpers'} live time={updatedAt} suffix={'ago'} />
                </>
              ) : null}
            </span>
          </div>
        }
      />
      <Report id={publicKey} block={reportData} adAccounts={[adAccount]} disabled={true} />
    </PageMain>
  );
};
