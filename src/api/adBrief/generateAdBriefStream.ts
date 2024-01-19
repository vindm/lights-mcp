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

  const messages = [
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: prompt
        },
        imageUrl
          ? {
              type: 'image_url',
              image_url: {
                url: imageUrl,
                ...(detail && { detail: detail })
              }
            }
          : null
      ].filter(Boolean)
    }
  ];

  return requestGpt4vChatCompletions(
    {
      messages
    },
    {
      stream: true
    }
  );
};
