import { openAI } from './openAI';

export const requestGpt4vChatCompletions = async (
  params: {
    messages: any[];
  },
  opts: {
    stream?: boolean;
    maxTokens?: number;
    response_format;
  } = {}
) => {
  const { messages } = params;
  const { stream, response_format, maxTokens = 3000 } = opts;

  return openAI.chat.completions.create({
    model: 'gpt-4o',
    messages,
    max_tokens: maxTokens,
    stream: stream,
    response_format
  });
};
