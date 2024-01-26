import { useQuery, UseQueryResult } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { ModelFields } from '#/src/api/datamodel';

export function getModelFieldsQueryKey(accountId?: string) {
  return ['getModelFields', accountId];
}

export function getModelFieldsQueryUrl(accountId?: string) {
  return `/data/fields?accountId=${accountId}`;
}

export function useModelFieldsQuery(accountId?: string): UseQueryResult<ModelFields[]> {
  return useQuery({
    queryKey: getModelFieldsQueryKey(accountId),
    queryFn: ({ queryKey }) => httpClient.get(getModelFieldsQueryUrl(queryKey[1])),
    enabled: Boolean(accountId)
  });
}
