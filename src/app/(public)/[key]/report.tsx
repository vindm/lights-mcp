'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { AuthLoading } from '#/packages/authentication/components/AuthLoading';
import { ContentItemPublicBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemPublicTopBar } from '#/packages/content-item/components/ContentItemPublicTopBar';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import type { ContentItemByPublicKey } from '#/packages/content-item/types/ContentItem';
import { PDF_EXPORT_SOURCE, PUBLIC_CONTENT_SOURCE } from '#/packages/content-item/utils/utm';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { RichTextEditor } from '#/packages/ui/src/components/RichTextEditor';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageMain } from '#/src/components/Page/PageLayout/PageMain';
import { Report, ReportProps, useReportModel } from '#/src/components/Report/Report';

export const PublicReport = (props: { uuid: string; isExport?: boolean }) => {
  const publicKey = props.uuid;
  const isExport = props.isExport;

  const searchParams = useSearchParams();
  const publicBoardKey = searchParams.get('pid');
  const noui = searchParams.get('noui');
  const disableUI = noui === '1';

  const { data, isLoading, isError, error } = useContentItemByPublicKeyQuery(publicKey);
  const { data: parentData } = useContentItemByPublicKeyQuery(publicBoardKey);
  const { item: report, adAccount } = (data || {}) as ContentItemByPublicKey;

  const reportData =
    !report?.specs || Array.isArray(report?.specs) ? ({} as AdBreakdownSpecs) : report?.specs;

  const model = useReportModel({
    id: publicKey,
    block: reportData,
    reportType: report?.type
  });

  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  const reportComponent = (props?: Partial<ReportProps>) => (
    <Report
      id={publicKey}
      model={model}
      adAccounts={[adAccount]}
      disabled={true}
      reportType={report?.type}
      {...props}
    />
  );
  if (isLoading) {
    return <AuthLoading />;
  }

  if (isError || error) {
    return (
      <div className='mx-auto max-w-7xl sm:px-6 lg:px-8 mt-10'>
        <EmptyScreen
          title={'Report not found'}
          subtitle={`Looks like this report doesn't exist or is no longer available.`}
          Icon={ExclamationTriangleIcon}
          buttonLabel={'Back to Home'}
          buttonProps={{ to: '/' }}
        />
      </div>
    );
  }

  if (disableUI) {
    return (
      <PageMain key={publicKey} className='p-4 lg:px-10 lg:pt-4 pb-6 mx-auto max-w-7xl !px-2 !py-0'>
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
      className='p-4 lg:px-10 lg:pt-4 mx-auto max-w-7xl min-h-screen flex pb-12'
    >
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between h-8 w-full'}>
            <ContentItemPublicBreadcrumbs
              contentItem={report}
              parentContentItem={parentData?.item}
              utmSource={isExport ? PDF_EXPORT_SOURCE : PUBLIC_CONTENT_SOURCE}
              workspaceWhiteLabel={{
                name: data?.workspaceName,
                logo: data?.workspaceLogo
              }}
            />
            {!isExport && <ContentItemPublicTopBar contentItem={report} />}
          </div>
        }
        title={report?.name || 'Untitled report'}
        subtitle={
          report?.description && report?.description !== '<br>' ? (
            <RichTextEditor
              content={report?.description || ''}
              setContent={() => undefined} // No-op since it's disabled
              disabled={true}
              editorClassName='p-0 text-sm text-gray-500'
            />
          ) : null
        }
      />

      {reportComponent({ isExport })}
    </PageMain>
  );
};
