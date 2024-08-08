import { useModelFieldsMapQuery } from '#/src/queries/useModelFieldsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelField } from '#/src/types/ModelField';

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
