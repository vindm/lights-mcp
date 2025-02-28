import axios from 'axios';
import { NextRequest } from 'next/server';
import tiktokLoginConfig from '#/packages/ads-account/config/tiktokLoginConfig';

async function getHandler(req: NextRequest) {
  const accessToken = req.headers.get('Authorization') ?? '';

  try {
    const url = new URL(req.url);
    const basePath = url.pathname.replace('/api/tiktok', '');
    const apiUrl = `https://business-api.tiktok.com${basePath}${url.search}`;
    const apiURLObject = new URL(apiUrl);

    apiURLObject.searchParams.append('app_id', tiktokLoginConfig.app_id);
    apiURLObject.searchParams.append('secret', tiktokLoginConfig.client_secret);

    const { data } = await axios.get(apiURLObject.toString(), {
      headers: {
        'Access-Token': accessToken
      }
    });

    return Response.json(data);
  } catch (error: any) {
    console.error('Error fetching TikTok data:', error?.response?.data);
    return Response.json({ error: 'Error fetching TikTok data' }, { status: 500 });
  }
}

async function postHandler(req: NextRequest) {
  const accessToken = req.headers.get('Authorization') || '';

  try {
    const url = new URL(req.url);
    const basePath = url.pathname.replace('/api/tiktok', '');
    const apiUrl = `https://business-api.tiktok.com${basePath}/`;

    const res = await axios.post(
      apiUrl,
      {
        app_id: tiktokLoginConfig.app_id,
        access_token: accessToken
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return Response.json(res.data);
  } catch (error: any) {
    console.error('Error fetching Tiktok data:', error?.response?.data);
    return Response.json({ error: 'Error fetching TikTok data' }, { status: 500 });
  }
}

export const GET = getHandler;
export const POST = postHandler;
