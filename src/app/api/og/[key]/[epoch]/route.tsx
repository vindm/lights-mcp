import { Analytics } from '@segment/analytics-node';
import { ImageResponse } from 'next/og';
import { NextRequest, NextResponse } from 'next/server';
import { CreatedWithSuperads } from '#/src/api/openGraphImage/CreatedWithSuperads';
import { SCR_HEIGHT, SCR_WIDTH, screenshotURL } from '#/src/api/openGraphImage/screenshotURL';
import environmentConfig from '#/src/config/environmentConfig';

const BASE_URL = 'https://' + environmentConfig.domain;

const analytics = new Analytics({
  writeKey: process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY || 'NO_KEY',
  flushAt: 1
}).on('error', console.error);

export const maxDuration = 60;

export async function GET(_: NextRequest, { params }: { params: { key: string; epoch: string } }) {
  const key = params.key;
  const epoch = params.epoch;
  const url = `${BASE_URL}/${key}?noui=1&updatedAt=${epoch}`;
  const headResponse = await fetch(url, { method: 'HEAD' });

  if (!headResponse.ok) {
    return NextResponse.json({ success: false, message: 'Report not found' }, { status: 404 });
  }

  const screenshotJson = await screenshotURL(url);

  if (!screenshotJson) {
    return NextResponse.json(
      { success: false, message: 'Failed to generate screenshot' },
      { status: 500 }
    );
  }

  analytics.page({
    category: 'ogImage',
    anonymousId: 'NO_ID',
    properties: {
      url: `${BASE_URL}/api/og/${key}`,
      path: `/api/og/${key}`
    }
  });

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 40,
          color: 'black',
          background: '#FCF9EF',
          width: '100%',
          height: '100%',
          padding: '50px 200px',
          textAlign: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex'
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: 32,
            bottom: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            textAlign: 'left',
            height: 32,
            width: 245,
            zIndex: '3'
          }}
        >
          <CreatedWithSuperads />
        </div>
        <img
          src={screenshotJson}
          width={SCR_WIDTH}
          height={SCR_HEIGHT}
          style={{
            position: 'absolute',
            left: 24,
            top: 24,
            boxShadow: '0px 50px 70px 12px rgba(182, 177, 159, 0.3)',
            borderRadius: 11,
            zIndex: '1'
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 628
    }
  );
}
