import { requestGpt4vChatCompletions } from '#/src/api/openAI/requestGpt4vChatCompletions';
import { instructionsPrompt } from './prompts/instructionsPrompt';
import { markdownFormatPrompt } from './prompts/markdownFormatPrompt';

type Ad = {
  title: string;
  body: string;
  cta: string;
  imageUrl: string;
};

export const generateAdSuggestionStream = (params: {
  metric: string;
  ad: Ad & { metrics: Record<string, string> };
  refAds: (Ad & { metrics: Record<string, string> })[];
  detail?: string;
}) => {
  const { metric, ad, refAds, detail = 'high', imageUrl, title, body, cta } = params;

  const messages = [
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: [
            instructionsPrompt,
            markdownFormatPrompt,
            `------
              The current ad data is as follows:
              Title: ${ad.title}
              Body: ${ad.body}
              CTA: ${ad.cta}
              Performance metrics: ${JSON.stringify(ad.metrics)}
            ------`,
            `
              The metric we need to improve is ${metric}.
            `
          ].join('\n')
        },
        ad.imageUrl
          ? {
              type: 'image_url',
              image_url: {
                url: ad.imageUrl,
                ...(detail && { detail: detail })
              }
            }
          : null
      ].filter(Boolean)
    },
    ...refAds.map((ad, i) => ({
      role: 'user',
      content: [
        {
          type: 'text',
          text: `The benchmark ad (${i + 1}) data is as follows:
            Title: ${ad.title}
            Body: ${ad.body}
            CTA: ${ad.cta}
            Performance metrics: ${JSON.stringify(ad.metrics)}`
        },
        ad.imageUrl
          ? {
              type: 'image_url',
              image_url: {
                url: ad.imageUrl,
                ...(detail && { detail: detail })
              }
            }
          : null
      ].filter(Boolean)
    }))
  ].filter(Boolean);

  return requestGpt4vChatCompletions(
    {
      messages
    },
    {
      stream: true
    }
  );
};
