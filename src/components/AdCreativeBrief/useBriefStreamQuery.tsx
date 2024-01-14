import { useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useStreamQueryFn from '#/src/hooks/useStreamQuery';

export const useBriefStreamQuery = (props) => {
  const { ad, asset, isAssetsLoading } = props;

  const queryClient = useQueryClient();
  const queryKey = ['asset-brief', asset?.id, ad?.adId];
  const url = useMemo(() => {
    if (isAssetsLoading || !ad) {
      return '';
    }

    const urlObject = new URL(
      '/api/ad-brief-stream',
      process.env.NEXT_PUBLIC_DOMAIN || process.env.NEXT_PUBLIC_VERCEL_URL
    );

    if (asset?.type === 'IMAGE' && asset.source) {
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
    () => queryClient.getQueryData(queryKey) || queryFn()
  );

  return {
    data,
    error,
    isLoading
  };
};
