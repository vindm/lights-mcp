import { NextApiRequest } from 'next';
import linkedinLoginConfig from '#/src/config/linkedinLoginConfig';
import axios from 'axios';
import { redirect } from 'next/navigation';

export async function GET(req: NextApiRequest) {
  let accessToken = '';

  const url = new URL(req.url!);
  const code = url.searchParams.get('code');

  const randomString = Math.random().toString(36).substring(7);

  try {
    console.log('requesting token', randomString);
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

    console.log('response', randomString);
    console.log('response', response.data);

    accessToken = response.data.access_token;
  } catch (error) {
    console.error(error);
  }

  return redirect(`/connect-callback/linkedin/return?accessToken=${accessToken}`);
}
