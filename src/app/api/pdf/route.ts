import { NextRequest, NextResponse } from 'next/server';

const SUPERADS_EXPORTER_URL = process.env.SUPERADS_EXPORTER_URL;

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
      return new NextResponse('Failed to fetch PDF', { status: response.status });
    }

    const pdfBuffer = await response.arrayBuffer();
    const filename =
      response.headers.get('content-disposition')?.split('filename=')[1]?.replace(/["']/g, '') ||
      'superads-report.pdf';

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      }
    });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return new NextResponse('Error generating PDF', { status: 500 });
  }
}
