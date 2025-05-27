import { useQuery } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { FacebookPromotedPage } from '#/packages/ads-account/types/FacebookPromotedPage';
import httpClient from '#/src/libs/api/backendHttpClient';

export function usePromotedPagesQuery(accountId?: AdsAccount['id']) {
  return useQuery<FacebookPromotedPage[]>({
    queryKey: ['promoted-pages', accountId],
    queryFn: ({ queryKey }) =>
      httpClient.get(`/data/promoted-facebook-pages?accountId=${queryKey[1]}`),
    enabled: Boolean(accountId)
  });
}
