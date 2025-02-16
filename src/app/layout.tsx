import { getFrontendFlags } from '@unleash/nextjs';
import type { Metadata } from 'next';
import React from 'react';
import { getUserId, getUserSid } from '#/src/api/session/user';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';
import Providers from '#/src/app/providers';
import '../styles/globals.css';
import { getSessionSubscription } from '#/src/api/session/subscription';

export const metadata: Metadata = {
  title: 'Superads',
  description: 'Simple and powerful ad analytics that helps everyone make better decisions.',
  openGraph: { images: `https://app.superads.ai/superads-meta.png` }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = { workspaceId: await getSessionWorkspaceId() };
  const unleashContext = {
    sessionId: await getUserSid(),
    userId: await getUserId(),
    ...session
  };

  let frontendFlags;
  try {
    frontendFlags = await getFrontendFlags({ context: unleashContext });
  } catch (e) {
    console.error('catched', e);
  }

  const flagsConfig = {
    bootstrap: frontendFlags?.toggles,
    context: unleashContext
  };

  return (
    <html lang='en'>
      <head>
        <script
          async
          src='https://cdn.tolt.io/tolt.js'
          data-tolt='pk_y2pxRyXFjEecqYhBtCjWpzGS'
        ></script>
      </head>
      <body>
        <link rel='apple-touch-icon' sizes='180x180' href='/apple-touch-icon.png' />
        <link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png' />
        <link rel='icon' type='image/png' sizes='16x16' href='/favicon-16x16.png' />
        <link rel='apple-touch-startup-image' href='/apple-touch-icon.png'></link>
        <link rel='manifest' href='/site.webmanifest' />
        <link rel='mask-icon' href='/safari-pinned-tab.svg' color='#766af0' />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />
        <link
          href='https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap'
          rel='stylesheet'
          crossOrigin='anonymous'
        />

        <meta name='apple-mobile-web-app-title' content='Superads' />
        <meta name='application-name' content='Superads' />
        <meta name='msapplication-TileColor' content='#fcf9ef' />
        <meta name='theme-color' content='#fcf9ef' />
        <meta name='mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='black' />

        <Providers session={session} flagsConfig={flagsConfig}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
