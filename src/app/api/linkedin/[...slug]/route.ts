import axios from 'axios';
import { NextRequest } from 'next/server';

async function handler(req: NextRequest) {
  const accessToken = req.headers.get('Authorization') || '';

  try {
    const url = new URL(req.url);
    const apiUrl = url.pathname.replace('/api/linkedin', '') + url.search;
    const { data } = await axios.get(`https://api.linkedin.com${apiUrl}`, {
      headers: {
        Authorization: accessToken,
        'Linkedin-Version': '202401'
      }
    });

    return Response.json({ data });
  } catch (error: any) {
    console.error('Error fetching LinkedIn data:', error?.response?.data);
    return Response.json({ error }, { status: 500 });
  }
}

export const GET = handler;
