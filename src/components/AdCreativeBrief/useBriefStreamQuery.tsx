import { useQuery, useQueryClient } from '@tanstack/react-query';
import useStreamQueryFn from '#/src/hooks/useStreamQuery';
import { AdCreativeAssetType } from '#/src/types/AdCreative';

export const useBriefStreamQuery = (props) => {
  const { ad, asset, isAssetLoading } = props;

  const queryClient = useQueryClient();
  const queryKey = ['asset-brief', asset?.id, ad?.adId] as string[];

  const { queryFn, error, isLoading } = useStreamQueryFn({
    queryKey,
    url: '/api/ad-brief-stream',
    method: 'POST',
    body: JSON.stringify(
      ad
        ? {
            imageUrl: asset?.type === AdCreativeAssetType.IMAGE ? asset.source : ad.thumbnailUrl,
            title: ad.title,
            body: ad.body,
            cta: ad.cta || 'Learn more'
          }
        : {}
    )
  });

  const { data } = useQuery<string>({
    queryKey,
    queryFn: () => {
      return queryClient.getQueryData(queryKey) || queryFn();
    },
    enabled: Boolean(!isAssetLoading && ad)
  });

  return {
    data,
    error,
    isLoading
  };
};
