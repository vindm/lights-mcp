import React from 'react';
import { DashboardCollection } from './content';

type PageProps = {
  params: {
    uuid: string;
  };
};

export const dynamic = 'force-dynamic';

export default function DashboardCollectionPage(props: PageProps) {
  return <DashboardCollection {...props} />;
}
