import { type NextRequest } from 'next/server';
import { OpenAIStream, StreamingTextResponse } from 'ai';
import { generateAdBriefStream } from '#/src/api/adBrief/generateAdBriefStream';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  const json = await request.json();

  const { imageUrl, title, body, cta } = json;

  const stream = await generateAdBriefStream({
    imageUrl,
    title,
    body,
    cta
  });

  const openAIStream = OpenAIStream(stream);

  return new StreamingTextResponse(openAIStream);
}
