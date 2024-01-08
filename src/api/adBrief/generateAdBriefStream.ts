import { requestGpt4vChatCompletions } from '#/src/api/openAI/requestGpt4vChatCompletions';
import { instructionsPrompt } from './prompts/instructionsPrompt';
import { markdownFormatPrompt } from './prompts/markdownFormatPrompt';

export const generateAdBriefStream = (params: {
  title: string;
  body: string;
  cta: string;
  imageUrl: string;
  detail?: string;
}) => {
  const { imageUrl, detail, title, body, cta } = params;

  const prompt = [
    instructionsPrompt,
    markdownFormatPrompt,
    `------
      Here is the ad copywriting:
      Title: ${title}
      Body: ${body}
      CTA: ${cta}
    ------`
  ].join('\n');

  return requestGpt4vChatCompletions(
    {
      prompt,
      imageUrl,
      detail
    },
    {
      stream: true
    }
  );
};
