import {Metadata} from 'next'
import '../styles/globals.css'
import 'video.js/dist/video-js.css';
import '../styles/rct.css'
import Script from "next/script";
import Providers from "#/src/app/providers";
//import { Amplify } from 'aws-amplify';
//Amplify.configure({ ...amplifyConfig, ssr: true })

export const metadata: Metadata = {
    title: 'Superads',
    description: 'Simple and powerful ad analytics that helps everyone make better decisions.',
}
export default async function RootLayout({children}: { children: React.ReactNode }) {
    //const session = await getServerSession(authOptions);
    return (
        <html lang="en">
        <body>
        <Providers>{children}</Providers>
        <Script async defer crossOrigin="anonymous"
                src="https://connect.facebook.net/nb_NO/sdk.js#xfbml=1&version=v16.0&appId=188012497406477&autoLogAppEvents=1"
                nonce="XrwMQcwR"></Script>
        </body>
        </html>
    )

}

/*
<div id="fb-root"></div>

 */