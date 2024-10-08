'use client';

import React, { useCallback, useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { ContentItemBreadcrumbs } from '#/packages/content-items/components/ContentItemBreadcrumbs';
import { ContentItemDescriptionInput } from '#/packages/content-items/components/ContentItemDescriptionInput';
import { ContentItemNameInput } from '#/packages/content-items/components/ContentItemNameInput';
import { ContentItemTopBar } from '#/packages/content-items/components/ContentItemTopBar';
import { useUpdateContentItemSpecsMutation } from '#/packages/content-items/queries/useContentItemMutation';
import { useContentItemQuery } from '#/packages/content-items/queries/useContentItemQuery';
import type { ContentItem } from '#/packages/content-items/types/ContentItem';
import { Skeleton } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Report } from '#/src/components/Report/Report';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

type PageProps = {
  params?: {
    uuid: string;
  };
};

export function DashboardReport(props: PageProps) {
  const uuid = props.params?.uuid;

  const { data: report, isError, error } = useContentItemQuery(uuid);

  const updateData = useUpdateContentItemSpecsMutation(uuid);
  const analytics = useAnalytics();

  const isLoading = !report;
  const data = (
    !report?.specs || Array.isArray(report?.specs) ? {} : report?.specs
  ) as AdBreakdownSpecs;

  useEffect(() => {
    if (report) {
      document.title = [report?.name || 'Untitled', 'SuperAds'].filter(Boolean).join(' | ');
    }
  }, [report]);

  const updateDataWithAnalytics = useCallback(
    (data: AdBreakdownSpecs) =>
      updateData.mutateAsync(data).then(() => {
        analytics.track('contentItem.updateData', report);
      }),
    [analytics, updateData]
  );

  if (isError || error) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
        <h1 className='text-2xl font-bold leading-none tracking-tight text-gray-900 md:text-3xl lg:text-4xl outline-none'>
          Report not found
        </h1>
      </div>
    );
  }

  return (
    <DashboardReportContent
      isLoading={isLoading}
      report={report}
      data={data}
      updateFunction={updateDataWithAnalytics}
    />
  );
}

export function DashboardReportContent(props: {
  isLoading: boolean;
  report?: ContentItem;
  data?: AdBreakdownSpecs;
  updateFunction?: (data: AdBreakdownSpecs) => void;
}) {
  const { isLoading, report, data, updateFunction } = props;
  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  return (
    <div className='relative' data-updated-at={updatedAt}>
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between h-8'}>
            <ContentItemBreadcrumbs id={report?.id} />
            <ContentItemTopBar contentItem={report} isLoading={isLoading} />
          </div>
        }
        title={
          <Skeleton active={isLoading} width={'250px'}>
            <div className={'flex-1 max-w-full'}>
              <ContentItemNameInput contentItem={report} />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading} width={'400px'}>
            <ContentItemDescriptionInput contentItem={report} />
          </Skeleton>
        }
      />

      <Report
        key={report?.id}
        id={report?.id as ContentItem['id']}
        loading={isLoading}
        block={isLoading ? undefined : data}
        updateFunction={updateFunction}
      />
    </div>
  );
}
