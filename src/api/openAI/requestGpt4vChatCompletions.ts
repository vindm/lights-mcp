import { openAI } from './openAI';

export const requestGpt4vChatCompletions = async (
  params: {
    messages: any[];
  },
  opts: {
    stream?: boolean;
    maxTokens?: number;
  } = {}
) => {
  const { messages } = params;
  const { stream, maxTokens = 3000 } = opts;

  return openAI.chat.completions.create({
    model: 'gpt-4-vision-preview',
    messages,
    max_tokens: maxTokens,
    stream: stream
  });
};
