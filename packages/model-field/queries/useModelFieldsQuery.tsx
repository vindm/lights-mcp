import { UseQueryResult, keepPreviousData, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import httpClient from '#/src/libs/api/backendHttpClient';
import { updateModelField } from '../utils';

export type ModelFieldsQueryKey = [string, AdsAccount['id'][] | undefined];

export const getModelFieldsQueryKey = (accountIds?: AdsAccount['id'][]): ModelFieldsQueryKey => {
  return ['getModelFields', accountIds].filter(Boolean) as ModelFieldsQueryKey;
};

export const getModelFieldsQueryUrl = (accountIds?: AdsAccount['id'][]) => {
  return `/data/fields?accountIds=${accountIds}`;
};

export const getModelFieldsQueryResult = ({
  res,
  exclude
}: {
  res: ModelField[];
  exclude?: string[];
}): { list: ModelField[]; map: ModelFieldsMap } => {
  const list = res
    ?.map((field) => updateModelField(field))
    .filter((field) => {
      return field.groupName && !exclude?.includes(field.groupName);
    });

  return {
    list,
    map: list && new Map(list.map((field, i) => [field.propertyName, { ...field, index: i }]))
  };
};

export const useModelFieldsQuery = (
  accountIds?: AdsAccount['id'][]
): UseQueryResult<{ list: ModelField[]; map: ModelFieldsMap }> => {
  return useQuery<
    { list: ModelField[]; map: ModelFieldsMap },
    AxiosError,
    { list: ModelField[]; map: ModelFieldsMap },
    ModelFieldsQueryKey
  >({
    queryKey: getModelFieldsQueryKey(accountIds),
    queryFn: ({ queryKey }) => {
      return httpClient.get<ModelField[]>(getModelFieldsQueryUrl(queryKey[1])).then((res) =>
        getModelFieldsQueryResult({
          res,
          exclude: [
            // TODO: Uncomment when we add AI dimension
            // !subscription?.flags.aiDimension ? ModelFieldGroupName.AI_DIMENSION : null
          ].filter(Boolean) as string[]
        })
      );
    },
    refetchOnMount: false,
    placeholderData: keepPreviousData,
    enabled: Boolean(accountIds?.length)
  });
};
