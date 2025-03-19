import { NextRequest } from 'next/server';
import fetch from 'node-fetch';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return new Response('Image URL not provided', { status: 400 });
  }

  try {
    const url = new URL(imageUrl);
    const allowedDomains = [
      'superads.ai',
      'files.superads.ai',
      'superads-etl-prod.s3-accelerate.amazonaws.com'
    ];
    const isAllowed = allowedDomains.includes(url.hostname);

    if (!isAllowed) {
      return new Response('Domain not allowed', { status: 403 });
    }

    const response = await fetch(imageUrl, {
      redirect: 'error'
    });

    const contentType = response.headers.get('content-type');

    let finalContentType = contentType;

    if (contentType === 'binary/octet-stream') {
      const extension = imageUrl.split('?')[0].toLowerCase().split('.').pop();

      finalContentType =
        extension && ['jpeg', 'jpg', 'png'].includes(extension)
          ? `image/${extension}`
          : contentType;
    }

    if (!finalContentType?.startsWith('image/')) {
      return new Response('Invalid content type', { status: 400 });
    }

    const buffer = await response.arrayBuffer();

    return new Response(buffer, {
      status: response.status,
      headers: {
        'Content-Type': finalContentType ?? 'image/jpeg',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=86400'
      }
    });
  } catch (error) {
    console.error('Error fetching image:', error);
    return new Response('Error fetching image', { status: 500 });
  }
}
