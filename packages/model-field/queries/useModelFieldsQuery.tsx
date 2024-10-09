import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFields';
import { ModelField } from '#/packages/model-field/types/ModelField';
import httpClient from '#/src/api/backendHttpClient';

export type ModelFieldsQueryKey = [string, AdsAccount['id'] | undefined];

export const getModelFieldsQueryKey = (accountId?: AdsAccount['id']): ModelFieldsQueryKey => {
  return ['getModelFields', accountId];
};

export const getModelFieldsQueryUrl = (accountId?: AdsAccount['id']) => {
  return `/data/fields?accountId=${accountId}`;
};

export const useModelFieldsQuery = (accountId?: AdsAccount['id']): UseQueryResult<ModelField[]> => {
  return useQuery<ModelField[], AxiosError, ModelField[], ModelFieldsQueryKey>({
    queryKey: getModelFieldsQueryKey(accountId),
    queryFn: ({ queryKey }) => httpClient.get(getModelFieldsQueryUrl(queryKey[1])),
    enabled: Boolean(accountId)
  });
};

export const getModelFieldsQueryResult = (
  res: ModelField[]
): { list: ModelField[]; map: ModelFieldsMap } => ({
  list: res,
  map: res && new Map(res?.map((field) => [field.propertyName, field]))
});

export const useModelFieldsMapQuery = (
  accountId?: AdsAccount['id']
): UseQueryResult<{ list: ModelField[]; map: ModelFieldsMap }> => {
  return useQuery<
    { list: ModelField[]; map: ModelFieldsMap },
    AxiosError,
    { list: ModelField[]; map: ModelFieldsMap },
    ModelFieldsQueryKey
  >({
    queryKey: getModelFieldsQueryKey(accountId),
    queryFn: async ({ queryKey }) => {
      const res = await httpClient.get<ModelField[]>(getModelFieldsQueryUrl(queryKey[1]));

      return getModelFieldsQueryResult(res);
    },
    refetchOnMount: false,
    enabled: Boolean(accountId)
  });
};
