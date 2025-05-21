'use client';
import React from 'react';

import { DataSourcesList } from '#/src/components/DataSources/DataSourcesList';
import { PageHeader } from '#/src/components/Page/PageHeader';

export const dynamic = 'force-dynamic';

function DataSourcesPage() {
  return (
    <div data-testid='datasources-page'>
      <PageHeader
        title={'Data sources'}
        subtitle={'Connect and manage your ad data sources to unlock insights into your ads data.'}
        disableToggleSidebar
      />
      <DataSourcesList />
    </div>
  );
}

export default DataSourcesPage;
