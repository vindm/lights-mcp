import { useModelFieldsMapQuery } from '#/packages/model-fields/queries/useModelFieldsQuery';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import { AdsAccount } from '#/src/types/AdsAccount';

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
