'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import React, { FC, useEffect } from 'react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { useSessionWorkspaceId, useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { ReportContent } from './ReportContent';
import { ReportContentUplift } from './ReportContentUplift';
import { defaultSegments } from '../categorization/const';
import { CategorizationReportRules } from '../categorization/types';

interface UnifiedReportRouterProps {
  uuid?: string;
  reportType?: ContentItemType;
  parentId?: string;
  childIdAfter?: string;
  latestSelectedAdsAccountId?: string;
  categorizationRules?: CategorizationReportRules;
}

export const UnifiedReportRouter: FC<UnifiedReportRouterProps> = ({
  uuid,
  reportType,
  parentId,
  childIdAfter,
  latestSelectedAdsAccountId,
  categorizationRules
}) => {
  const queryClient = useQueryClient();
  const [workspace] = useWorkspace();
  const workspaceId = useSessionWorkspaceId();
  const { contentItemsMap } = useContentItems();

  const isDraft = uuid === 'draft' || (!uuid && reportType && parentId);

  const {
    data: existingReport,
    isError,
    isLoading: isLoadingReport,
    error
  } = useContentItemQuery(!isDraft && uuid ? uuid : undefined);

  useEffect(() => {
    if (!isDraft || !workspaceId || !reportType || !parentId) {
      return;
    }

    const tempId = 'draft';
    const item = {
      id: tempId,
      parentId,
      name: 'Draft',
      description: 'Draft',
      createdAt: Number(new Date().toISOString()),
      updatedAt: Number(new Date().toISOString()),
      deletedAt: null,
      children: [],
      workspaceId,
      specs: { content: '' },
      isRoot: false,
      isFolder: false,
      type: reportType,
      published: false,
      publicKey: null,
      isDraft: true
    };

    let updatedChildren: string[] = [];
    queryClient.setQueryData<ContentItem[]>(getContentItemsQueryKey(workspaceId), (input) => {
      if (input) {
        return [
          ...input.map((it) => {
            if (item.parentId === it.id) {
              updatedChildren = [...it.children];
              updatedChildren.push(tempId);
              return { ...it, children: updatedChildren };
            } else {
              return it;
            }
          }),
          item as ContentItem
        ];
      }
    });
  }, [workspaceId, parentId, reportType, queryClient, isDraft]);

  const report = isDraft
    ? ({
        id: 'draft',
        specs: { segments: categorizationRules ? defaultSegments(categorizationRules) : [] }
      } as ContentItem)
    : existingReport;
  const isLoading = isDraft ? false : !existingReport || isLoadingReport;

  useEffect(() => {
    if (existingReport && !isDraft) {
      document.title = [existingReport?.name || 'Untitled report', 'Superads']
        .filter(Boolean)
        .join(' | ');
    }
  }, [existingReport, isDraft]);

  if (
    !isDraft &&
    (isError || error || (existingReport && existingReport?.workspaceId !== workspace?.id))
  ) {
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

  if (isDraft && parentId && !contentItemsMap.get(parentId)) {
    return (
      <div className={'flex w-full h-full items-center justify-center'}>
        <EmptyScreen
          title={'Parent board not found'}
          subtitle={`Looks like this parent board doesn't exist or is no longer available.`}
          Icon={ExclamationTriangleIcon}
          buttonLabel={'Back to Home'}
          buttonProps={{ to: '/' }}
        />
      </div>
    );
  }

  const finalReportType = isDraft ? reportType : existingReport?.type;

  const renderReportContent = () => {
    const commonProps = {
      isLoading,
      report,
      latestSelectedAdsAccountId,
      ...(isDraft && { isDraft: true, parentId, childIdAfter })
    };

    switch (finalReportType) {
      case ContentItemType.BREAKDOWN_REPORT:
      case ContentItemType.CATEGORIZATION_REPORT:
        return <ReportContent reportType={finalReportType} {...commonProps} />;

      case ContentItemType.UPLIFT_REPORT:
        return <ReportContentUplift {...commonProps} />;

      default:
        return (
          <div className={'flex w-full h-full items-center justify-center'}>
            <EmptyScreen
              title={'Unsupported report type'}
              subtitle={`Report type "${finalReportType || report?.type}" is not supported.`}
              Icon={ExclamationTriangleIcon}
              buttonLabel={'Back to Home'}
              buttonProps={{ to: '/' }}
            />
          </div>
        );
    }
  };

  return renderReportContent();
};
