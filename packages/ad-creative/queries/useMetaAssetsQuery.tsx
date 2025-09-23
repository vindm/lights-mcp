import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import httpClient from '#/src/libs/api/backendHttpClient';

export function useMetaAssetsQuery(props: {
  id: ContentItem['id'];
  public?: boolean;
  adId?: string;
  accountId: string;
  workspaceId: string;
}) {
  return useQuery({
    queryKey: [
      'meta-media',
      props.adId,
      props.accountId,
      props.id,
      props.public,
      props.workspaceId
    ],
    queryFn: ({ queryKey }) =>
      queryKey[4]
        ? httpClient.get(
            `/content-item/public-key/${queryKey[3]}/assets-by-ad-id/${queryKey[1]}?accountId=${queryKey[2]}`
          )
        : queryKey[3] === 'draft'
          ? httpClient.get(
              `/content-item/assets-by-ad-id/${queryKey[1]}?accountId=${queryKey[2]}&workspaceId=${queryKey[5]}`
            )
          : httpClient.get(
              `/content-item/${queryKey[3]}/assets-by-ad-id/${queryKey[1]}?accountId=${queryKey[2]}`
            ),
    placeholderData: keepPreviousData,
    enabled: Boolean(props.adId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}

export function useDynamicImageQuery(props: {
  id: ContentItem['id'];
  public?: boolean;
  adId?: string;
  hash?: string;
  accountId: string;
}) {
  return useQuery({
    queryKey: ['dynamic-asset', props.adId, props.hash, props.accountId, props.id, props.public],
    queryFn: ({ queryKey }) =>
      queryKey[5]
        ? httpClient.post(`/content-item/public-key/${queryKey[4]}/dynamic-image`, {
            adId: queryKey[1],
            hash: queryKey[2],
            accountId: queryKey[3]
          })
        : httpClient.post(`/content-item/${queryKey[4]}/dynamic-image`, {
            adId: queryKey[1],
            hash: queryKey[2],
            accountId: queryKey[3]
          }),
    placeholderData: keepPreviousData,
    enabled: Boolean(props.adId && props.hash && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}

export function useDynamicVideoQuery(props: {
  id: ContentItem['id'];
  public?: boolean;
  adId?: string;
  videoId?: string;
  accountId: string;
}) {
  return useQuery({
    queryKey: ['dynamic-asset', props.adId, props.videoId, props.accountId, props.id, props.public],
    queryFn: ({ queryKey }) =>
      queryKey[5]
        ? httpClient.post(`/content-item/public-key/${queryKey[4]}/dynamic-video`, {
            adId: queryKey[1],
            videoId: queryKey[2],
            accountId: queryKey[3]
          })
        : httpClient.post(`/content-item/${queryKey[4]}/dynamic-video`, {
            adId: queryKey[1],
            videoId: queryKey[2],
            accountId: queryKey[3]
          }),
    placeholderData: keepPreviousData,
    enabled: Boolean(props.adId && props.videoId && props.accountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
