'use client';

import React, { FC, useCallback, useMemo, useState } from 'react';
import { ContentItemBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemDescriptionInput } from '#/packages/content-item/components/ContentItemDescriptionInput';
import { ContentItemNameInput } from '#/packages/content-item/components/ContentItemNameInput';
import { ContentItemTopBar } from '#/packages/content-item/components/ContentItemTopBar';
import { ReportContextProvider } from '#/packages/content-item/components/ReportContextProvider';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { type ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { CategorizationReport } from '#/packages/report/categorization/components/CategorizationReport';
import { Skeleton } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useReportModel } from '#/src/components/Report/Report';
import { ReportContentProps } from '../types';

export const ReportContentCategorization: FC<ReportContentProps> = ({
  isLoading,
  report,
  isDraft,
  parentId,
  latestSelectedAdsAccountId,
  childIdAfter
}) => {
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
    latestSelectedAdsAccountId,
    reportType: ContentItemType.CATEGORIZATION_REPORT
  });

  return (
    <ReportContextProvider
      type={ContentItemType.CATEGORIZATION_REPORT}
      uuid={report?.id as ContentItem['id']}
      candidateForSave={candidateForSave}
      setCandidateForSave={setCandidateForSave}
      data={data}
      resetModelValue={model.resetModelValue}
      isDraft={isDraft}
      parentId={parentId}
      childIdAfter={childIdAfter}
    >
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

        <CategorizationReport model={model} loading={isLoading} />
      </div>
    </ReportContextProvider>
  );
};
