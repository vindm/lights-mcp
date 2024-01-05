import { useQuery } from '@tanstack/react-query';
import { adAnalysisPrompt } from './prompt';

export const useBriefQuery = (props) => {
  const { ad, asset } = props;

  console.log({ ad, source: asset?.source });

  return useQuery({
    queryKey: ['asset-brief', asset?.source],
    queryFn: async ({ queryKey }) => {
      const response = await fetch('/api/upload_gpt4v', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          file: queryKey[1],
          prompt: `${adAnalysisPrompt}
            ------
            Here are Ad texts:
            Title: ${ad.title}
            Body: ${ad.body}
            CTA: "Learn more"
            ------`,
          detail: 'high',
          max_tokens: 2000
        })
      });

      const result = await response.json();
      const extracted = result.analysis.replace(/['"]?```json\n/, '').replace(/\n```['"]?/, '');
      const parsed = JSON.parse(extracted);

      return parsed;
    },
    enabled: Boolean(ad && asset?.source)
  });
};
