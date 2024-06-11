import { useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { AdsAccount } from '#/src/types/AdsAccount';
import { FacebookPromotedPage } from '#/src/types/FacebookPromotedPage';

export function usePromotedPagesQuery(accountId?: AdsAccount['id']) {
  return useQuery<FacebookPromotedPage[]>({
    queryKey: ['promoted-pages', accountId],
    queryFn: ({ queryKey }) =>
      httpClient.get(`/data/promoted-facebook-pages?accountId=${queryKey[1]}`),
    enabled: Boolean(accountId)
  });
}
