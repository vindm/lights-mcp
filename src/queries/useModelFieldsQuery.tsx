import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelField } from '#/src/types/ModelField';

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

export const useModelFieldsMapQuery = (
  accountId?: AdsAccount['id']
): UseQueryResult<{ data: ModelField[]; list: ModelFieldsMap }> => {
  return useQuery<
    any,
    AxiosError,
    { data: ModelField[]; list: ModelFieldsMap },
    ModelFieldsQueryKey
  >({
    queryKey: getModelFieldsQueryKey(accountId),
    queryFn: async ({ queryKey }) => {
      const res = await httpClient.get<ModelField[]>(getModelFieldsQueryUrl(queryKey[1]));

      return {
        data: res,
        list: res && new Map(res?.map((field) => [field.propertyName, field]))
      };
    },
    enabled: Boolean(accountId)
  });
};
