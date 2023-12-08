import { Metadata } from 'next';
import '../styles/globals.css';
import 'video.js/dist/video-js.css';
import '../styles/rct.css';
import Script from 'next/script';
import Providers from '#/src/app/providers';
import React from "react";
//import { Amplify } from 'aws-amplify';
//Amplify.configure({ ...amplifyConfig, ssr: true })

export const metadata: Metadata = {
  title: 'Superads',
  description: 'Simple and powerful ad analytics that helps everyone make better decisions.'
};
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  //const session = await getServerSession(authOptions);
  return (
    <html lang='en'>
      <body>
      <link rel="icon" href="/favicon.ico" sizes="any"/>
      <link
          rel="icon"
          href="/icon?<generated>"
          type="image/<generated>"
          sizes="<generated>"
      />
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link rel='preconnect' href='https://fonts.gstatic.com'/>
        <link
          href='https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap'
          rel='stylesheet'
        />
        <Providers>{children}</Providers>
        <Script
          async
          defer
          crossOrigin='anonymous'
          src={`https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v16.0&appId=${process.env.NEXT_PUBLIC_FB_APP_ID || '188012497406477'}&autoLogAppEvents=1`}
          nonce='XrwMQcwR'
        ></Script>
      </body>
    </html>
  );
}

/*
<div id="fb-root"></div>

 */
