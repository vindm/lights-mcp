import React from 'react';
import { DashboardReport } from './content';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

export default async function DashboardReportPage(props: PageProps) {
  return <DashboardReport {...props} />;
}
