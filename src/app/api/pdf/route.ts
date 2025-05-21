import { NextRequest, NextResponse } from 'next/server';
import { config } from '#/src/config';

const SUPERADS_EXPORTER_URL = config.superadsExporterUrl;

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const publicKey = searchParams.get('publicKey');
    const timestamp = searchParams.get('timestamp');

    if (!publicKey || !SUPERADS_EXPORTER_URL) {
      return new NextResponse('Missing credentials', { status: 400 });
    }

    const response = await fetch(
      `${SUPERADS_EXPORTER_URL}/pdf?publicKey=${publicKey}&timestamp=${timestamp}`
    );

    if (!response.ok) {
      return new NextResponse('Failed to generate PDF', { status: response.status });
    }

    const data = await response.json();

    return new NextResponse(JSON.stringify(data), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      }
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return new NextResponse('Error generating PDF', { status: 500 });
  }
}
