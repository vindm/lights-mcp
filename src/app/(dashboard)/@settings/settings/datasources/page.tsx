'use client';
import Script from 'next/script';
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
      <Script
        async
        defer
        crossOrigin='anonymous'
        src={`https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v21.0&appId=${
          process.env.NEXT_PUBLIC_FB_APP_ID || '188012497406477'
        }&autoLogAppEvents=1`}
        nonce='XrwMQcwR'
      ></Script>
    </div>
  );
}

export default DataSourcesPage;
