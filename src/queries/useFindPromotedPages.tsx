import { useQuery } from '@tanstack/react-query/build/modern/index';
import httpClient from '#/src/api/backendHttpClient';

export function useFindPromotedPages(accountId?: string) {
  return useQuery({
    queryKey: ['promoted-pages', accountId],
    queryFn: () => httpClient.get(`/data/promoted-facebook-pages?accountId=${accountId}`),
    enabled: Boolean(accountId)
  });
}
