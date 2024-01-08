import { NextRequest, NextResponse } from 'next/server';
import { generateAdBrief } from '#/src/api/adBrief/generateAdBrief';

export async function POST(request: NextRequest) {
  const { imageUrl, detail, title, body, cta } = await request.json();

  try {
    const result = await generateAdBrief({
      imageUrl,
      detail,
      title,
      body,
      cta
    });

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error('Error sending request to OpenAI:', error);
    return NextResponse.json({ success: false, message: 'Error sending request to OpenAI' });
  }
}
