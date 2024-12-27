'use client';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { ContentItemPublicBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemPublicTopBar } from '#/packages/content-item/components/ContentItemPublicTopBar';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import type {
  ContentItem,
  ContentItemByPublicKey
} from '#/packages/content-item/types/ContentItem';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { Report, ReportProps } from '#/src/components/Report/Report';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const PublicReport = (props: { params: { key: ContentItem['publicKey'] } }) => {
  const publicKey = props.params.key as string;

  const searchParams = useSearchParams();
  const publicBoardKey = searchParams.get('pid');
  const noui = searchParams.get('noui');
  const disableUI = noui === '1';

  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(publicKey);
  const { data: parentData } = useContentItemByPublicKeyQuery(publicBoardKey);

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
    <PageMain
      key={publicKey}
      data-updated-at={updatedAt}
      className='mx-auto max-w-7xl min-h-screen flex pb-12'
    >
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between h-8 w-full'}>
            <ContentItemPublicBreadcrumbs
              contentItem={report}
              parentContentItem={parentData?.item}
            />
            <ContentItemPublicTopBar contentItem={report} />
          </div>
        }
        title={report?.name || 'Untitled report'}
        subtitle={
          report?.description ? (
            <div
              dangerouslySetInnerHTML={{ __html: report?.description || '' }}
              className='outline-none text-sm text-gray-500'
            />
          ) : null
        }
      />

      {reportComponent()}
    </PageMain>
  );
};
