import { UseQueryResult, keepPreviousData, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import httpClient from '#/src/api/backendHttpClient';

export type ModelFieldsQueryKey = [string, AdsAccount['id'][] | undefined];

export const getModelFieldsQueryKey = (accountIds?: AdsAccount['id'][]): ModelFieldsQueryKey => {
  return ['getModelFields', accountIds].filter(Boolean);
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
    ?.map((field) =>
      [Breakdown.AD_ACCOUNT_ID, Breakdown.PLATFORM].includes(field.propertyName)
        ? {
            ...field,
            includeThumbnail: true
          }
        : field
    )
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
