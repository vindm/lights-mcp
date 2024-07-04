import { getFrontendFlags } from '@unleash/nextjs';
import type { Metadata } from 'next';
import Script from 'next/script';
import React from 'react';
import { getUserId, getUserSid } from '#/src/api/session/user';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import Providers from '#/src/app/providers';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'SuperAds',
  description: 'Simple and powerful ad analytics that helps everyone make better decisions.'
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = { workspaceId: await getSessionWorkspaceId() };
  const unleashContext = {
    sessionId: await getUserSid(),
    userId: await getUserId()
  };

  let frontendFlags;
  try {
    frontendFlags = await getFrontendFlags({ context: unleashContext });
  } catch (e) {
    console.log('catched', e);
  }

  const flagsConfig = {
    bootstrap: frontendFlags?.toggles,
    context: unleashContext
  };

  return (
    <html lang='en'>
      <body>
        <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
        <link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png' />
        <link rel='icon' type='image/png' sizes='16x16' href='/favicon-16x16.png' />
        <link rel='apple-touch-startup-image' href='/apple-touch-icon.png'></link>
        <link rel='manifest' href='/site.webmanifest' />
        <link rel='mask-icon' href='/safari-pinned-tab.svg' color='#766af0' />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' />
        <link
          href='https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap'
          rel='stylesheet'
        />

        <meta name='apple-mobile-web-app-title' content='SuperAds' />
        <meta name='application-name' content='SuperAds' />
        <meta name='msapplication-TileColor' content='#fcf9ef' />
        <meta name='theme-color' content='#fcf9ef' />
        <meta name='apple-mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='black' />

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
