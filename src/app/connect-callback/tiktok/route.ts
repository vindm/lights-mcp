import axios from 'axios';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';
import tiktokLoginConfig from '#/src/config/tiktokLoginConfig';

export async function GET(req: NextRequest) {
  let accessToken = '';

  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const stateString = url.searchParams.get('state');

  let state;
  try {
    state = JSON.parse(stateString || '');
  } catch (e) {
    state = {};
  }

  console.log(url, url.searchParams);

  try {
    const response = await axios.post(
      'https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token',
      {
        auth_code: code,
        app_id: tiktokLoginConfig.app_id,
        secret: tiktokLoginConfig.client_secret
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    accessToken = response.data.data.access_token;
  } catch (error) {
    console.error(error);
  }

  return redirect(`/connect-callback/tiktok/return?accessToken=${accessToken}&sid=${state.sid}`);
}
