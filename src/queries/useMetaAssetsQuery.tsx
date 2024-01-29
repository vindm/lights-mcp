import { useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';

export function useMetaAssetsQuery(props: { adId?: string; accountId: string }) {
  return useQuery({
    queryKey: ['meta-media', props.adId, props.accountId],
    queryFn: () =>
      httpClient.get(`/data/meta-assets?adId=${props.adId}&accountId=${props.accountId}`),
    enabled: Boolean(props.adId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
