import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsQuery } from '#/packages/model-field/queries/useModelFieldsQuery';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const useModelFieldsByAdsAccountIds = (
  adsAccountIds?: AdsAccount['id'][]
): {
  isLoading: boolean;
  isFetching: boolean;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
} => {
  const { data, isLoading, isFetching } = useModelFieldsQuery(adsAccountIds);

  return {
    isLoading,
    isFetching,
    modelFields: data?.list,
    modelFieldsMap: data?.map
  };
};
export const useModelFieldsByAdsAccounts = (
  adsAccounts?: AdsAccount[]
): {
  isLoading: boolean;
  isFetching: boolean;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
} => {
  const ids = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);

  return useModelFieldsByAdsAccountIds(ids);
};
