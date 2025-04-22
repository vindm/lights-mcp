import { NextRequest, NextResponse } from 'next/server';

const DEVELOPER_TOKEN = process.env.GOOGLE_ADS_DEVELOPER_TOKEN;
const CLIENT_ID = process.env.GOOGLE_ADS_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_ADS_CLIENT_SECRET;
const GOOGLE_ADS_API_VERSION = 'v17';
const NEXT_PUBLIC_DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

interface GoogleAdsTokenResponse {
  access_token: string;
  refresh_token: string;
  error?: string;
}

interface CustomerDetails {
  id: string;
  descriptive_name: string;
  currency_code: string;
  loginAccountId: string;
}

interface CustomerClientDetails {
  client_customer: string;
  descriptive_name: string;
  id: string;
  level: number;
  manager: boolean;
  status: string;
  currency_code: string;
  loginAccountId: string;
}

async function exchangeCodeForTokens(code: string): Promise<GoogleAdsTokenResponse> {
  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      code,
      client_id: CLIENT_ID!,
      client_secret: CLIENT_SECRET!,
      redirect_uri: `https://${NEXT_PUBLIC_DOMAIN}/connect-callback/google-ads/return`,
      grant_type: 'authorization_code'
    })
  });

  return tokenResponse.json();
}

async function fetchAccessibleCustomers(accessToken: string): Promise<string[]> {
  const response = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers:listAccessibleCustomers`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'developer-token': DEVELOPER_TOKEN!
      }
    }
  );

  const data = await response.json();

  return data.resourceNames;
}

async function fetchCustomerDetails(
  customerId: string,
  accessToken: string
): Promise<CustomerDetails[]> {
  const response = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}/googleAds:search`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'developer-token': DEVELOPER_TOKEN!,
        'login-customer-id': customerId
      },
      body: JSON.stringify({
        query: `
          SELECT
            customer.id,
            customer.descriptive_name,
            customer.currency_code,
            customer.manager,
            customer.status
          FROM customer
          WHERE customer.id = '${customerId}'
        `
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    return [];
  }

  const filteredResults = data.results
    .map((result: any) => ({ ...result.customer, loginAccountId: customerId }))
    .filter((resource: any) => resource.descriptiveName && !resource.manager);

  // console.log('[CUSTOMER]', filteredResults);

  return filteredResults;
}

async function fetchCustomerClients(
  customerId: string,
  accessToken: string
): Promise<CustomerClientDetails[]> {
  const response = await fetch(
    `https://googleads.googleapis.com/${GOOGLE_ADS_API_VERSION}/customers/${customerId}/googleAds:search`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'developer-token': DEVELOPER_TOKEN!,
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

  const data = await response.json();

  if (!response.ok || !data.results) {
    return [];
  }

  const filteredResults = data.results
    .map((result: any) => ({
      ...result.customerClient,
      loginAccountId: customerId
    }))
    .filter((account: any) => !account.manager);

  // console.log('[CLIENTS]', filteredResults);

  return filteredResults;
}

export async function POST(request: NextRequest) {
  if (!DEVELOPER_TOKEN || !CLIENT_ID || !CLIENT_SECRET) {
    return NextResponse.json({ success: false, error: 'Missing credentials' }, { status: 400 });
  }

  try {
    const { code } = await request.json();
    const tokens = await exchangeCodeForTokens(code);

    if (tokens.error) {
      console.error('Error fetching tokens:', { tokens, code });
      return NextResponse.json({ success: false, error: tokens.error }, { status: 400 });
    }

    const accessibleCustomers = await fetchAccessibleCustomers(tokens.access_token);
    const customerIds = accessibleCustomers.map((resourceName) => resourceName.split('/')[1]);

    const [customerDetails, customerClients] = await Promise.all([
      Promise.all(customerIds.map((id) => fetchCustomerDetails(id, tokens.access_token))),
      Promise.all(customerIds.map((id) => fetchCustomerClients(id, tokens.access_token)))
    ]);

    const finalCustomersDetails = [...customerDetails.flat(), ...customerClients.flat()];

    return NextResponse.json({
      success: true,
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      customersDetails: finalCustomersDetails
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
