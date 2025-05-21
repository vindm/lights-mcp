import React from 'react';
import { DashboardCollection } from './content';

type PageProps = {
  params: Promise<{
    uuid: string;
  }>;
};

export const dynamic = 'force-dynamic';

export default async function DashboardCollectionPage(props: PageProps) {
  const params = await props.params;
  const uuid = params.uuid;

  return <DashboardCollection uuid={uuid} />;
}
