import { NextRequest, NextResponse } from 'next/server';

const DEVELOPER_TOKEN = process.env.GOOGLE_ADS_DEVELOPER_TOKEN;
const CLIENT_ID = process.env.GOOGLE_ADS_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_ADS_CLIENT_SECRET;
const GOOGLE_ADS_API_VERSION = 'v17';
const NEXT_PUBLIC_DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

export async function POST(request: NextRequest) {
  if (!DEVELOPER_TOKEN || !CLIENT_ID || !CLIENT_SECRET) {
    return NextResponse.json({ success: false, error: 'Missing credentials' }, { status: 400 });
  }

  const { code } = await request.json();

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      code,
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      redirect_uri: `https://${NEXT_PUBLIC_DOMAIN}/connect-callback/google-ads/return`,
      grant_type: 'authorization_code'
    })
  });

  const tokens = await tokenResponse.json();

  if (tokens.error) {
    console.error('Error fetching tokens: ', { tokens, code });

    return NextResponse.json({ success: false, error: tokens.error }, { status: 400 });
  }

  const customerResponse = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers:listAccessibleCustomers`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
        'Content-Type': 'application/json',
        'developer-token': DEVELOPER_TOKEN
      }
    }
  );

  const customerData = await customerResponse.json();

  const customersDetails = await Promise.all(
    customerData.resourceNames.map(async (resourceName: string) => {
      const customerId = resourceName.split('/')[1];
      const customerDetailsResponse = await fetch(
        `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}/googleAds:search`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${tokens.access_token}`,
            'Content-Type': 'application/json',
            'developer-token': DEVELOPER_TOKEN,
            'login-customer-id': customerId
          },
          body: JSON.stringify({
            query: `
              SELECT
                customer.id,
                customer.descriptive_name,
                customer.currency_code
              FROM customer
              WHERE customer.id = '${customerId}'
            `
          })
        }
      );

      const responseJson = await customerDetailsResponse.json();

      if (!customerDetailsResponse.ok) {
        return {
          customerId,
          error: responseJson
        };
      }

      return responseJson.results[0].customer;
    })
  );

  return NextResponse.json({
    success: true,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    customersDetails
  });
}
