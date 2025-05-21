import Script from 'next/script';
import React from 'react';
import DashboardHome from '#/src/app/(dashboard)/(reporting)/content';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { config } from '#/src/config';

export default function DashboardHomePage() {
  return (
    <div id={'home-page'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <DashboardHome />

      <Script
        async
        defer
        crossOrigin='anonymous'
        src={`https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v21.0&appId=${config.fbAppId}&autoLogAppEvents=1`}
        nonce='XrwMQcwR'
      ></Script>
    </div>
  );
}
