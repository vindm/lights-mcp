import React from 'react';
import { DashboardReport } from './content';

type PageProps = {
  params: Promise<{
    uuid: string;
  }>;
};

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: PageProps) {
  const params = await props.params;
  const uuid = params.uuid;

  return <DashboardReport uuid={uuid} />;
}
