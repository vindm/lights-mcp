import { NextResponse } from 'next/server';
import { config } from '#/src/config';

const GOOGLE_ADS_CLIENT_ID = config.googleAdsClientId;
const NEXT_PUBLIC_DOMAIN = config.domain;

export async function GET() {
  if (!GOOGLE_ADS_CLIENT_ID) {
    return NextResponse.json({
      status: 500,
      error: 'GOOGLE_ADS_CLIENT_ID is not defined'
    });
  }

  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
  const options = {
    redirect_uri: `https://${NEXT_PUBLIC_DOMAIN}/connect-callback/google-ads/return`,
    client_id: GOOGLE_ADS_CLIENT_ID,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/adwords'
    ].join(' ')
  };
  const qs = new URLSearchParams(options);
  return NextResponse.redirect(`${rootUrl}?${qs.toString()}`);
}
