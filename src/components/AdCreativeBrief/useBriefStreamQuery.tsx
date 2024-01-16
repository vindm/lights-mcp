import { useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useStreamQueryFn from '#/src/hooks/useStreamQuery';
import { AdCreativeAssetType } from '#/src/components/AdCreative/enums';

const baseUrl = process.env.NEXT_PUBLIC_DOMAIN || process.env.NEXT_PUBLIC_VERCEL_URL;

export const useBriefStreamQuery = (props) => {
  const { ad, asset, isAssetsLoading } = props;

  const queryClient = useQueryClient();
  const queryKey = ['asset-brief', asset?.id, ad?.adId];
  const url = useMemo(() => {
    if (isAssetsLoading || !ad) {
      return '';
    }

    const urlObject = new URL('/api/ad-brief-stream', `https://${baseUrl}`);

    if (asset?.type === AdCreativeAssetType.IMAGE && asset.source) {
      urlObject.searchParams.append('imageUrl', asset.source);
    }
    urlObject.searchParams.append('title', ad.title);
    urlObject.searchParams.append('body', ad.body);
    urlObject.searchParams.append('cta', ad.cta || 'Learn more');

    return urlObject.toString();
  }, [ad, asset, isAssetsLoading]);

  const { queryFn, error, isLoading } = useStreamQueryFn({
    queryKey,
    url
  });

  const { data } = useQuery<string>(
    queryKey,
    () => {
      return queryClient.getQueryData(queryKey) || queryFn();
    },
    {
      enabled: Boolean(url)
    }
  );

  return {
    data,
    error,
    isLoading
  };
};
