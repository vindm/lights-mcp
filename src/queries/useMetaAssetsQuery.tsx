import { useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { ContentItem } from '#/src/types/ContentItem';

export function useMetaAssetsQuery(props: {
  id: ContentItem['id'];
  public?: boolean;
  adId?: string;
  accountId: string;
}) {
  return useQuery({
    queryKey: ['meta-media', props.adId, props.accountId, props.id, props.public],
    queryFn: ({ queryKey }) =>
      queryKey[4]
        ? httpClient.get(
            `/content-item/public-key/${queryKey[3]}/meta-assets-by-ad-id/${queryKey[1]}`
          )
        : httpClient.get(`/data/meta-assets?adId=${queryKey[1]}&accountId=${queryKey[2]}`),
    enabled: Boolean(props.adId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
