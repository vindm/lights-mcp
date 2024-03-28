import axios from 'axios';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

import linkedinLoginConfig from '#/src/config/linkedinLoginConfig';

export async function GET(req: NextRequest) {
  let accessToken = '';
  let refreshToken = '';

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
    const response = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', null, {
      params: {
        grant_type: 'authorization_code',
        code: code,
        client_id: linkedinLoginConfig.client_id,
        client_secret: linkedinLoginConfig.client_secret,
        redirect_uri: linkedinLoginConfig.redirect_uri
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    accessToken = response.data.access_token;
    refreshToken = response.data.refresh_token;
  } catch (error) {
    console.error(error);
  }

  return redirect(
    `/connect-callback/linkedin/return?accessToken=${accessToken}&refreshToken=${refreshToken}&sid=${state.sid}`
  );
}
