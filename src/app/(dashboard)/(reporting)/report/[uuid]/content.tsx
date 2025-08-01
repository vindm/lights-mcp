'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { ContentItemBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemDescriptionInput } from '#/packages/content-item/components/ContentItemDescriptionInput';
import { ContentItemNameInput } from '#/packages/content-item/components/ContentItemNameInput';
import { ContentItemTopBar } from '#/packages/content-item/components/ContentItemTopBar';
import { ReportContextProvider } from '#/packages/content-item/components/ReportContextProvider';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { Skeleton } from '#/packages/ui';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { LogoFooter } from '#/src/components/Page/PageLayout/LogoFooter';
import { Report, useReportModel } from '#/src/components/Report/Report';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

type PageProps = {
  uuid: string;
  latestSelectedAdsAccountId?: string;
};

export const DashboardReport: FC<PageProps> = ({ uuid, latestSelectedAdsAccountId }) => {
  const [workspace] = useWorkspace();
  const { data: report, isError, isLoading: isLoadingReport, error } = useContentItemQuery(uuid);
  const isLoading = !report || isLoadingReport;

  useEffect(() => {
    if (report) {
      document.title = [report?.name || 'Untitled report', 'Superads'].filter(Boolean).join(' | ');
    }
  }, [report]);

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
      latestSelectedAdsAccountId={latestSelectedAdsAccountId}
    />
  );
};

export const DashboardReportContent: FC<{
  isLoading: boolean;
  report?: ContentItem;
  isDraft?: boolean;
  parentId?: string;
  latestSelectedAdsAccountId?: string;
  childIdAfter?: string;
}> = ({ isLoading, report, isDraft, parentId, latestSelectedAdsAccountId, childIdAfter }) => {
  const data = useMemo(
    () => (!report?.specs || Array.isArray(report?.specs) ? {} : report?.specs) as AdBreakdownSpecs,
    [report]
  );

  const updatedAt = report?.updatedAt ? Number(`${report?.updatedAt}000`) : null;

  const { contentItemsMap } = useContentItems();
  const blocked = contentItemsMap.get(report?.id as ContentItem['id'])?.blocked;

  const [candidateForSave, setCandidateForSave] = useState<AdBreakdownSpecs | null>(data);
  const updateFunction = useCallback(
    (data: AdBreakdownSpecs) => {
      setCandidateForSave(data);
    },
    [setCandidateForSave]
  );

  const finalData = useMemo(() => {
    return candidateForSave || data;
  }, [candidateForSave, data]);

  const model = useReportModel({
    id: report?.id,
    block: isLoading ? undefined : finalData,
    updateFunction,
    latestSelectedAdsAccountId
  });

  return (
    <ReportContextProvider
      uuid={report?.id as ContentItem['id']}
      candidateForSave={candidateForSave}
      setCandidateForSave={setCandidateForSave}
      data={data}
      resetModelValue={model.resetModelValue}
      isDraft={isDraft}
      parentId={parentId}
      childIdAfter={childIdAfter}
    >
      <div className='flex flex-1 flex-col relative' data-updated-at={updatedAt}>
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

        <LogoFooter className='mt-6' />
      </div>
    </ReportContextProvider>
  );
};
