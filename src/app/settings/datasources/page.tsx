import React from 'react';

import { DataSourcesList } from '#/src/components/DataSources/DataSourcesList';
import { PageHeader } from '#/src/components/Page/PageHeader';

export const dynamic = 'force-dynamic';

async function DataSourcesPage() {
  return (
    <div>
      <PageHeader
        title={'Data sources'}
        subtitle={'Connect and manage your ad data sources to unlock insights into your ads data.'}
      />
      <DataSourcesList />
    </div>
  );
}

export default DataSourcesPage;
