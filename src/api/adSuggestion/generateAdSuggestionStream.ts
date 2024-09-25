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
      role: 'system',
      content: `You are an EXPERT in paid social ads and creative design analysis.
      Your mission is to optimize the performance of a current advertisement based on a comparison with top-performing benchmark ads.
      Do not mention benchmark ads at all! User doesn't know about it at all.`
    },
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: `I will supply several top-performing advertisements (benchmark ads), each with image, copywriting data, and performance metrics. These ads serve as benchmarks for excellence. Your task is to conduct a comprehensive analysis of the current ad and the benchmark ads, considering the title, body, CTA, image, and performance metrics, and generate detailed recommendations for improvements in each element of the current ad. Draw inspiration from the successful elements identified in the benchmark ads, but do not create completely new ads—focus on small variations to improve the current ad’s performance, specifically for improving the ${metric}. Also, do not mention specific benchmark ads' IDs or names in your recommendations.

Present your analysis using the following structure:

### Why the current ad might be working
Analyze why the current ad might be working based on its creative elements (title, body, CTA, image, tone of voice, etc.) and its performance metrics. Take this into account when suggesting variation ideas.

### Why the current ad might not be working
Analyze why the current ad might not be performing as well as expected in terms of the key metric (${metric}) and identify any potential weaknesses in the creative or messaging. Consider these when suggesting variation ideas.

### Visual ideas
Provide suggestions for visual variation ideas that could improve the ad's performance. Use bullet points or numbered lists to present the information in an organized manner.

### Copy ideas
Provide suggestions for copy variation ideas that could improve the ad's performance. Use bullet points or numbered lists to present the information in an organized manner.

------------

Here is the target ad that we want to improve:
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
    },
    ...refAds.map((ad, i) => ({
      role: 'user',
      content: [
        {
          type: 'text',
          text: `Here is the top-performing ad #(${i + 1}) within the same campaign:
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
