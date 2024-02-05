import { AxiosError } from 'axios';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';

export type ModelFieldsQueryKey = [string, AdsAccount['id'] | undefined];

export const getModelFieldsQueryKey = (accountId?: AdsAccount['id']): ModelFieldsQueryKey => {
  return ['getModelFields', accountId];
};

export const getModelFieldsQueryUrl = (accountId?: AdsAccount['id']) => {
  return `/data/fields?accountId=${accountId}`;
};

export const useModelFieldsQuery = (accountId?: string): UseQueryResult<ModelField[]> => {
  return useQuery<ModelField[], AxiosError, ModelField[], ModelFieldsQueryKey>({
    queryKey: getModelFieldsQueryKey(accountId),
    queryFn: ({ queryKey }) => httpClient.get(getModelFieldsQueryUrl(queryKey[1])),
    enabled: Boolean(accountId)
  });
};
