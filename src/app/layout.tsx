import { getFrontendFlags } from '@unleash/nextjs';
import type { Metadata } from 'next';
import React from 'react';
import { Theme } from '#/packages/ui/src/types/theme';
import { getThemeFromCookies } from '#/packages/ui/src/utils/getThemeFromCookies';
import { getUserId, getUserSid } from '#/src/api/session/user';
import { getSessionWorkspaceCreatedAt, getSessionWorkspaceId } from '#/src/api/session/workspace';
import Providers from '#/src/app/providers';
import '../styles/globals.css';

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
    createdAt: await getSessionWorkspaceCreatedAt(),
    ...session
  };

  let frontendFlags;
  try {
    frontendFlags = await getFrontendFlags({ context: unleashContext });
  } catch (e) {
    console.error('catched', e);
  }

  const flagsConfig = {
    bootstrap: frontendFlags?.toggles || [],
    context: unleashContext
  };

  const theme = getThemeFromCookies();

  return (
    <html lang='en'>
      <head>
        <script
          async
          src='https://cdn.tolt.io/tolt.js'
          data-tolt='pk_y2pxRyXFjEecqYhBtCjWpzGS'
        ></script>
      </head>
      <body className={theme === Theme.DARK ? 'dark' : theme === Theme.LIGHT ? 'light' : ''}>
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
        <meta name='msapplication-TileColor' content='#f7f9f2' />
        <meta name='theme-color' content='#f7f9f2' />
        <meta name='mobile-web-app-capable' content='yes' />
        <meta name='apple-mobile-web-app-status-bar-style' content='black' />

        <Providers session={session} flagsConfig={flagsConfig}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
