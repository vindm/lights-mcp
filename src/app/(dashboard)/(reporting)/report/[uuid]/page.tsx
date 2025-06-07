import { redirect } from 'next/navigation';
import React from 'react';
import { getWorkspaceLatestSelectedAdsAccountId } from '#/src/libs/session/workspace/workspaceLatestSelectedAdsAccountId';
import { DashboardReport } from './content';
import { DashboardReportDraft } from './draft';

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

  const latestSelectedAdsAccountId = await getWorkspaceLatestSelectedAdsAccountId();

  if (!parentId && uuid === 'draft') {
    return redirect(`/`);
  }

  if (uuid === 'draft' && parentId) {
    return (
      <DashboardReportDraft
        parentId={parentId}
        latestSelectedAdsAccountId={latestSelectedAdsAccountId}
        childIdAfter={childIdAfter}
      />
    );
  }

  return <DashboardReport uuid={uuid} latestSelectedAdsAccountId={latestSelectedAdsAccountId} />;
}
