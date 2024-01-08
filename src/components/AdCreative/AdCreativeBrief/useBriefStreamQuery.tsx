import { useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import useStreamQueryFn from '#/src/hooks/useStreamQuery';

export const useBriefStreamQuery = (props) => {
  const { ad, asset } = props;

  const queryClient = useQueryClient();
  const queryKey = ['asset-brief', asset?.source, ad?.adId];
  const url = useMemo(() => {
    if (!asset || !ad) {
      return '';
    }

    const urlObject = new URL('/api/ad-brief-stream', process.env.NEXT_PUBLIC_DOMAIN);

    if (asset.type === 'IMAGE') {
      urlObject.searchParams.append('imageUrl', asset.source);
    }
    urlObject.searchParams.append('title', ad.title);
    urlObject.searchParams.append('body', ad.body);
    urlObject.searchParams.append('cta', ad.cta || 'Learn more');

    return urlObject.toString();
  }, [ad, asset]);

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
