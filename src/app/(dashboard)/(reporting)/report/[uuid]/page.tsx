import { redirect } from 'next/navigation';
import React from 'react';
import {
  REPORT_TYPE_TO_CONTENT_ITEM_TYPE,
  ReportType,
  UnifiedReportRouter
} from '#/packages/report';
import { getWorkspaceLatestSelectedAdsAccountId } from '#/src/libs/session/workspace/workspaceLatestSelectedAdsAccountId';

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: {
  params: Promise<{ uuid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const uuid = params.uuid;
  const parentId = searchParams.parentId?.toString();
  const childIdAfter = searchParams.childIdAfter?.toString();
  const type = searchParams.type?.toString() as ReportType;

  const isDraft = uuid === 'draft';

  const latestSelectedAdsAccountId = await getWorkspaceLatestSelectedAdsAccountId();

  const reportType =
    type && REPORT_TYPE_TO_CONTENT_ITEM_TYPE[type]
      ? REPORT_TYPE_TO_CONTENT_ITEM_TYPE[type]
      : REPORT_TYPE_TO_CONTENT_ITEM_TYPE[ReportType.BREAKDOWN];

  if (isDraft && (!parentId || !reportType)) {
    return redirect(`/`);
  }

  return (
    <UnifiedReportRouter
      uuid={uuid}
      reportType={reportType}
      parentId={parentId}
      childIdAfter={childIdAfter}
      latestSelectedAdsAccountId={latestSelectedAdsAccountId}
    />
  );
}
