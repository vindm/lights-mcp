import { type NextRequest } from 'next/server';
import { OpenAIStream, StreamingTextResponse } from 'ai';
import { generateAdSuggestionStream } from '#/src/api/adSuggestion/generateAdSuggestionStream';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  const json = await request.json();

  console.log({ json });

  const stream = await generateAdSuggestionStream({
    metric: json.metric,
    ad: json.ad,
    refAds: json.refAds,
    detail: 'high'
  });

  const openAIStream = OpenAIStream(stream);

  return new StreamingTextResponse(openAIStream);
}
