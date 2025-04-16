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

  // const bearerToken =

  const bearerToken = tokens.access_token;

  const customerResponse = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers:listAccessibleCustomers`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        'Content-Type': 'application/json',
        'developer-token': DEVELOPER_TOKEN
      }
    }
  );

  const customerData = await customerResponse.json();

  // console.log('customerData', customerData);

  const customersDetails = await Promise.all(
    customerData.resourceNames.map(async (resourceName: string) => {
      const customerId = resourceName.split('/')[1];
      const customerDetailsResponse = await fetch(
        `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}/googleAds:search`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${bearerToken}`,
            'Content-Type': 'application/json',
            'developer-token': DEVELOPER_TOKEN,
            'login-customer-id': customerId
          },
          body: JSON.stringify({
            query: `SELECT
                customer_client.client_customer,
                customer_client.descriptive_name,
                customer_client.id,
                customer_client.level,
                customer_client.manager,
                customer_client.status,
                customer_client.currency_code
            FROM customer_client WHERE customer_client.level = 1`
          })
        }
      );

      const responseJson = await customerDetailsResponse.json();

      if (!customerDetailsResponse.ok || !responseJson.results) {
        return {
          customerId,
          error: responseJson
        };
      }

      return responseJson.results
        .map((result: any) => ({
          ...result.customerClient,
          loginAccountId: customerId
        }))
        .filter((account: any) => account.manager === false);
    })
  );

  const finalCustomersDetails = customersDetails.flat(1).filter((item: any) => !item.error);

  return NextResponse.json({
    success: true,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    customersDetails: finalCustomersDetails
  });
}
