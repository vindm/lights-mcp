import { requestGpt4vChatCompletions } from '#/src/libs/openAI/requestGpt4vChatCompletions';
import { instructionsPrompt } from './prompts/instructionsPrompt';
import { jsonFormatPrompt } from './prompts/jsonFormatPrompt';

export const generateAdBrief = async (params: {
  title: string;
  body: string;
  cta: string;
  imageUrl: string;
  detail?: string;
}) => {
  const { imageUrl, detail, title, body, cta } = params;

  const prompt = [
    instructionsPrompt,
    jsonFormatPrompt,
    `------
      Here is the ad copywriting:
      Title: ${title}
      Body: ${body}
      CTA: ${cta}
    ------`
  ].join('\n');

  const response = await requestGpt4vChatCompletions({
    prompt,
    imageUrl,
    detail
  });

  const result = response?.choices[0]?.message?.content;

  return result;
};
