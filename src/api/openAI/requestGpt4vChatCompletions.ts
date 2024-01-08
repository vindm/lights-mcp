import { openAI } from './openAI';

export const requestGpt4vChatCompletions = async (
  params: {
    prompt: string;
    imageUrl: string;
    detail?: string;
  },
  opts: {
    stream?: boolean;
    maxTokens?: number;
  } = {}
) => {
  const { prompt, imageUrl, detail } = params;
  const { stream, maxTokens = 3000 } = opts;

  const userMessageContentChunks: any[] = [
    {
      type: 'text',
      text: prompt
    }
  ];

  if (imageUrl) {
    userMessageContentChunks.push({
      type: 'image_url',
      image_url: {
        url: imageUrl,
        ...(detail && { detail: detail })
      }
    });
  }

  return openAI.chat.completions.create({
    model: 'gpt-4-vision-preview',
    messages: [
      {
        role: 'user',
        content: userMessageContentChunks
      }
    ],
    max_tokens: maxTokens,
    stream: stream
  });
};
