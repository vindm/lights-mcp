'use client';
import { LockClosedIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { Button, RelativeTimeStamp } from '#/packages/ui';
import { AuthLoading } from '#/src/components/auth/AuthLoading';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { Report, ReportProps } from '#/src/components/Report/Report';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';

export const PublicReport = (props: { params: { key: ContentItem['publicKey'] } }) => {
  const publicKey = props.params.key as string;

  const searchParams = useSearchParams();
  const noui = searchParams.get('noui');
  const disableUI = noui === '1';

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

  const reportComponent = (props?: Partial<ReportProps>) => (
    <Report id={publicKey} block={reportData} adAccounts={[adAccount]} disabled={true} {...props} />
  );

  if (disableUI) {
    return (
      <PageMain key={publicKey} className='mx-auto max-w-7xl !px-2 !py-0'>
        <style global jsx>{`
          .intercom-lightweight-app {
            display: none;
          }
        `}</style>
        {reportComponent({ disableUI: true })}
      </PageMain>
    );
  }

  return (
    <PageMain key={publicKey} className='mx-auto max-w-7xl' data-updated-at={updatedAt}>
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
            <Button
              isStatic
              color={'primary'}
              icon={LockClosedIcon}
              tip={
                <div className={'flex flex-col gap-y-1'}>
                  <span className={'font-semibold'}>Read-only mode</span>
                  <p className={'max-w-full whitespace-break-spaces text-start'}>
                    This is the published version of the report, and it is in read-only mode.
                    <br />
                    Any updates made here will not be saved.
                  </p>
                </div>
              }
            >
              Read only
            </Button>
          </div>
        }
      />
      {reportComponent()}
    </PageMain>
  );
};
