import axios from 'axios';
import { NextRequest } from 'next/server';
import linkedinLoginConfig from '#/packages/ads-account/config/linkedinLoginConfig';

async function handler(req: NextRequest) {
  try {
    const body = new URLSearchParams();
    body.append('client_id', linkedinLoginConfig.client_id);
    body.append('client_secret', linkedinLoginConfig.client_secret);
    const jsonBody = await req.json();
    body.append('token', jsonBody.token);

    const { data } = await axios.post('https://www.linkedin.com/oauth/v2/revoke', body.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    return new Response(JSON.stringify({ data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Error revoking LinkedIn token:', error?.response?.data);
    return new Response(JSON.stringify({ error: error?.response?.data }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export const POST = handler;
