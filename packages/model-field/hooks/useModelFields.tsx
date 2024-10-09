import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsMapQuery } from '#/packages/model-field/queries/useModelFieldsQuery';
import { ModelField } from '#/packages/model-field/types/ModelField';

export type ModelFieldsMap = Map<ModelField['propertyName'], ModelField>;
export const useModelFields = (
  adsAccountId?: AdsAccount['id']
): {
  isLoading: boolean;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
} => {
  const { data, isLoading } = useModelFieldsMapQuery(adsAccountId);

  return {
    isLoading,
    modelFields: data?.list,
    modelFieldsMap: data?.map
  };
};
