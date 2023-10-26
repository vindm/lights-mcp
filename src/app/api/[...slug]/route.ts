import amplifyConfig from "#/src/config/amplifyConfig";
import {Amplify, withSSRContext} from "aws-amplify";

//export const runtime = 'edge'; // 'nodejs' is the default
//export const preferredRegion = 'iad1'; // only execute this function on iad1
export const dynamic = 'force-dynamic'; // no caching

const APIURL = process.env.BACKEND_BASE_URL || ""

Amplify.configure({...amplifyConfig, ssr: true})

async function handler(request: Request): Promise<Response> {
    console.log(amplifyConfig)
    console.log(amplifyConfig)

    // Extract the URL from the request
    const url = new URL(request.url);

    // Replace '/api' with 'http://api.superads.com'
    const apiUrl = url.pathname.replace(/^\/api/, APIURL) + url.search;

    // Create a new Headers object from the original request headers
    const headers = new Headers();


    // hack to get SSR to work
    const modifiedRequest = {...request, headers: {...request.headers, cookie: request.headers.get("cookie")}}
    const SSR = withSSRContext({req: modifiedRequest})
    try {
        const session = await SSR.Auth.currentSession()
        if (APIURL.includes("localhost") || APIURL.includes('127.0.0.1')) {
            const user = await SSR.Auth.currentUserInfo()
            headers.set('cognito-sub', user.attributes.sub)
        } else {
            headers.set('cognito-access-token', session.getAccessToken().getJwtToken())
            headers.set('cognito-id-token', session.getIdToken().getJwtToken())
        }
    } catch (e) {
        if (e !== "No current user") {
            console.log(e);
        }
    }


    // Create a new request object with the updated URL and original request properties
    const isGetHead = ["GET", "HEAD"].includes(request.method)
    const newRequest = new Request(apiUrl, {
        method: request.method,
        headers: headers,
        body: isGetHead ? undefined : await request.text(),
    })
    console.log(newRequest)

    // Forward the request and return the response
    const response = await fetch(newRequest);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;

}

export const GET = handler
export const POST = handler
export const PUT = handler
export const PATCH = handler
export const DELETE = handler
