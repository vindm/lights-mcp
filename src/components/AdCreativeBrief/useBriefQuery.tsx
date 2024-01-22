import { useQuery } from '@tanstack/react-query';

export const useBriefQuery = (props) => {
  const { ad, asset } = props;

  return useQuery({
    queryKey: ['asset-brief', asset?.source, ad?.adId],
    queryFn: async ({ queryKey }) => {
      const response = await fetch('/api/ad-brief', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          imageUrl: queryKey[1],
          title: ad.title,
          body: ad.body,
          cta: 'Learn more',
          detail: 'high',
          max_tokens: 3000
        })
      });

      const result = await response.json();
      const extracted = result.result.replace(/['"]?```json\n/, '').replace(/\n```['"]?/, '');

      return JSON.parse(extracted);
    },
    enabled: Boolean(ad && asset?.source),
    refetchOnMount: false,
    refetchOnWindowFocus: false
  });
};
