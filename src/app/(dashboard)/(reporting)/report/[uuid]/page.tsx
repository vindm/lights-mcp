import { redirect } from 'next/navigation';
import React from 'react';
import { UnifiedReportRouter, getReportTypeFromSearchParams } from '#/packages/report';
import { getWorkspaceLatestSelectedAdsAccountId } from '#/src/libs/session/workspace/workspaceLatestSelectedAdsAccountId';

type PageProps = {
  params: Promise<{
    uuid: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: PageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const uuid = params.uuid;
  const parentId = searchParams.parentId?.toString();
  const childIdAfter = searchParams.childIdAfter?.toString();

  const isDraft = uuid === 'draft';

  const latestSelectedAdsAccountId = await getWorkspaceLatestSelectedAdsAccountId();

  if (isDraft) {
    if (!parentId) {
      return redirect(`/`);
    }

    const reportType = getReportTypeFromSearchParams({
      get: (key: string) => searchParams[key]?.toString() || null
    });

    if (!reportType) {
      return redirect(`/`);
    }

    return (
      <UnifiedReportRouter
        reportType={reportType}
        parentId={parentId}
        childIdAfter={childIdAfter}
        latestSelectedAdsAccountId={latestSelectedAdsAccountId}
      />
    );
  }

  return (
    <UnifiedReportRouter uuid={uuid} latestSelectedAdsAccountId={latestSelectedAdsAccountId} />
  );
}
