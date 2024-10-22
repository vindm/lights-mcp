import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';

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
            `/content-item/public-key/${queryKey[3]}/assets-by-ad-id/${queryKey[1]}?accountid=${queryKey[2]}`
          )
        : httpClient.get(
            `/content-item/${queryKey[3]}/assets-by-ad-id/${queryKey[1]}?accountid=${queryKey[2]}`
          ),
    placeholderData: keepPreviousData,
    enabled: Boolean(props.adId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
