import { NextResponse } from 'next/server';

export async function POST(request: Request, props: { params: Promise<{ slug: string[] }> }) {
  const body = await request.json();
  const slug = (await props.params).slug.join('/');
  const myHeaders = new Headers();
  myHeaders.append('accept', 'application/json');
  myHeaders.append('cache-control', 'no-cache');
  myHeaders.append('Content-Type', 'application/json');

  const requestOptions = {
    method: 'POST',
    headers: myHeaders,
    body: JSON.stringify(body)
  };

  try {
    const response = await fetch(
      'https://api.superads.ai/api/meta-aggregated/' + slug,
      requestOptions
    );

    const data = await response.text();
    return new NextResponse(data, {
      status: response.status,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, cache-control, accept',
        'Content-Type': response.headers.get('Content-Type') || 'text/plain'
      }
    });
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      {
        status: 500,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, cache-control, accept'
        }
      }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, cache-control, accept'
      }
    }
  );
}
