import type { Metadata } from 'next';
import Script from 'next/script';
import React from 'react';
import { Theme } from '#/packages/ui/src/types/theme';
import { getThemeFromCookies } from '#/packages/ui/src/utils/getThemeFromCookies';
import '../styles/globals.css';
import { config } from '#/src/config';
import AmplifyInit from '#/src/libs/amplify/AmplifyInit';
import ChurnkeyInit from '#/src/libs/churnkey/ChurnkeyInit';
import DatadogInit from '#/src/libs/datadog/DatadogInit';

export const metadata: Metadata = {
  title: 'Superads',
  description: 'Simple and powerful ad analytics that helps everyone make better decisions.',
  openGraph: { images: `https://app.superads.ai/superads-meta.png` }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = await getThemeFromCookies();

  return (
    <html lang='en'>
      <body className={theme === Theme.DARK ? 'dark' : theme === Theme.LIGHT ? 'light' : ''}>
        <link rel='mask-icon' href='/safari-pinned-tab.svg' color='#766af0' />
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

        <AmplifyInit />
        <DatadogInit />
        <ChurnkeyInit />

        {children}

        <Script
          key={'fbapi-script'}
          async
          defer
          crossOrigin='anonymous'
          src={`https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v21.0&appId=${config.fbAppId}&autoLogAppEvents=1`}
          nonce='XrwMQcwR'
          strategy={'lazyOnload'}
        />

        <Script id='getreditus-tracking' strategy='afterInteractive'>
          {`(function (w, d, s, p, t) { w.gr = w.gr || function () { w.gr.ce = 60; w.gr.q = w.gr.q || []; w.gr.q.push(arguments); }; p = d.getElementsByTagName(s)[0]; t = d.createElement(s); t.async = true; t.src = "https://script.getreditus.com/v2.js"; p.parentNode.insertBefore(t, p); })(window, document, "script"); gr("initCustomer", "0a906708-b594-41f8-b841-41445d034539"); gr("track", "pageview");`}
        </Script>
      </body>
    </html>
  );
}
