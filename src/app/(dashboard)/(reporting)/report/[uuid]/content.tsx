'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React, { FC, useCallback, useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { ContentItemBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemDescriptionInput } from '#/packages/content-item/components/ContentItemDescriptionInput';
import { ContentItemNameInput } from '#/packages/content-item/components/ContentItemNameInput';
import { ContentItemTopBar } from '#/packages/content-item/components/ContentItemTopBar';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useUpdateContentItemSpecsMutation } from '#/packages/content-item/queries/useContentItemMutation';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { Skeleton } from '#/packages/ui';
import { useWorkspace } from '#/src/api/session/hooks/useWorkspace';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Report, useReportModel } from '#/src/components/Report/Report';

type PageProps = {
  params?: {
    uuid: string;
  };
};

export const DashboardReport: FC<PageProps> = (props) => {
  const uuid = props.params?.uuid;
  const [workspace] = useWorkspace();
  const { data: report, isError, error } = useContentItemQuery(uuid);

  const updateData = useUpdateContentItemSpecsMutation(uuid);
  const analytics = useAnalytics();

  const isLoading = !report;
  const data = (
    !report?.specs || Array.isArray(report?.specs) ? {} : report?.specs
  ) as AdBreakdownSpecs;

  useEffect(() => {
    if (report) {
      document.title = [report?.name || 'Untitled report', 'Superads'].filter(Boolean).join(' | ');
    }
  }, [report]);

  const updateDataWithAnalytics = useCallback(
    (data: AdBreakdownSpecs) =>
      updateData.mutateAsync(data).then(() => {
        analytics.track('contentItem.updateData', report);
      }),
    [analytics, report, updateData]
  );

  if (isError || error || report?.workspaceId !== workspace?.id) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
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

  return (
    <DashboardReportContent
      isLoading={isLoading}
      report={report}
      data={data}
      updateFunction={updateDataWithAnalytics}
    />
  );
};

const DashboardReportContent: FC<{
  isLoading: boolean;
  report?: ContentItem;
  data?: AdBreakdownSpecs;
  updateFunction?: (data: AdBreakdownSpecs) => void;
}> = ({ isLoading, report, data, updateFunction }) => {
  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  const { contentItemsMap } = useContentItems();
  const blocked = contentItemsMap.get(report?.id as ContentItem['id'])?.blocked;

  const model = useReportModel({
    id: report?.id,
    block: isLoading ? undefined : data,
    updateFunction
  });

  return (
    <div className='flex flex-1 flex-col relative -mb-[72px]' data-updated-at={updatedAt}>
      <PageHeader
        breadcrumbs={
          <div className={'flex items-start justify-between min-h-8 gap-4 w-full'}>
            <ContentItemBreadcrumbs id={report?.id} />
            {!blocked && (
              <ContentItemTopBar
                contentItem={report}
                isLoading={isLoading}
                undo={model.undo}
                undoAvailable={model.undoAvailable}
              />
            )}
          </div>
        }
        title={
          <Skeleton active={isLoading} width={'250px'}>
            <div className={'flex-1 max-w-full'}>
              <ContentItemNameInput contentItem={report} disabled={blocked} />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading} width={'400px'}>
            <ContentItemDescriptionInput contentItem={report} disabled={blocked} />
          </Skeleton>
        }
      />

      <Report
        key={report?.id}
        model={model}
        id={report?.id as ContentItem['id']}
        loading={isLoading}
        updateFunction={updateFunction}
        blocked={blocked}
      />
    </div>
  );
};
