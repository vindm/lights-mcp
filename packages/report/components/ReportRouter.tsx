'use client';

import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React, { FC, useEffect } from 'react';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { CONTENT_ITEM_TYPE_TO_REPORT_TYPE, ReportProps, ReportType } from '../types';
import { ReportContentBreakdown } from './ReportContentBreakdown';
import { ReportContentCategorization } from './ReportContentCategorization';
import { ReportContentUplift } from './ReportContentUplift';

export const ReportRouter: FC<ReportProps> = ({ uuid, latestSelectedAdsAccountId }) => {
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

  const reportType = CONTENT_ITEM_TYPE_TO_REPORT_TYPE[report?.type as ContentItemType];

  switch (reportType) {
    case ReportType.BREAKDOWN:
      return (
        <ReportContentBreakdown
          isLoading={isLoading}
          report={report}
          latestSelectedAdsAccountId={latestSelectedAdsAccountId}
        />
      );

    case ReportType.CATEGORIZATION:
      return (
        <ReportContentCategorization
          isLoading={isLoading}
          report={report}
          latestSelectedAdsAccountId={latestSelectedAdsAccountId}
        />
      );

    case ReportType.UPLIFT:
      return (
        <ReportContentUplift
          isLoading={isLoading}
          report={report}
          latestSelectedAdsAccountId={latestSelectedAdsAccountId}
        />
      );

    default:
      return (
        <div className={'flex w-full h-full items-center justify-center'}>
          <EmptyScreen
            title={'Unsupported report type'}
            subtitle={`Report type "${report?.type}" is not supported.`}
            Icon={ExclamationTriangleIcon}
            buttonLabel={'Back to Home'}
            buttonProps={{ to: '/' }}
          />
        </div>
      );
  }
};
