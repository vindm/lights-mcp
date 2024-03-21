import React from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import { getFrontendFlags } from '@unleash/nextjs';
import Providers from '#/src/app/providers';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import { getUserId, getUserSid } from '#/src/api/session/user';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Superads',
  description: 'Simple and powerful ad analytics that helps everyone make better decisions.'
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = { workspaceId: await getSessionWorkspaceId() };
  const unleashContext = {
    sessionId: await getUserSid(),
    userId: await getUserId()
  };

  const { toggles } = await getFrontendFlags({ context: unleashContext });

  const flagsConfig = {
    bootstrap: toggles,
    context: unleashContext
  };

  return (
    <html lang='en'>
      <body>
        <link rel='icon' href='/favicon.ico' sizes='any' />
        {/*<link rel='icon' href='/icon?<generated>' type='image/<generated>' sizes='<generated>' />*/}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' />
        <link
          href='https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap'
          rel='stylesheet'
        />
        <Providers session={session} flagsConfig={flagsConfig}>
          {children}
        </Providers>
        <Script
          async
          defer
          crossOrigin='anonymous'
          src={`https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v16.0&appId=${
            process.env.NEXT_PUBLIC_FB_APP_ID || '188012497406477'
          }&autoLogAppEvents=1`}
          nonce='XrwMQcwR'
        ></Script>
      </body>
    </html>
  );
}
