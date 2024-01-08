import { type NextRequest } from 'next/server';
import { OpenAIStream, StreamingTextResponse } from 'ai';
import { generateAdBriefStream } from '#/src/api/adBrief/generateAdBriefStream';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const imageUrl = searchParams.get('imageUrl') || '';
  const detail = searchParams.get('detail') || '';
  const title = searchParams.get('title') || '';
  const body = searchParams.get('body') || '';
  const cta = searchParams.get('cta') || 'Learn more';

  const stream = await generateAdBriefStream({
    imageUrl,
    detail,
    title,
    body,
    cta
  });

  const openAIStream = OpenAIStream(stream);

  return new StreamingTextResponse(openAIStream);
}
