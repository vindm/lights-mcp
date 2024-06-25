import { useMemo } from 'react';
import { useModelFieldsMapQuery, useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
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
  const { data: modelFields, isLoading } = useModelFieldsQuery(adsAccountId);
  const modelFieldsMap = useMemo(
    () => modelFields && new Map(modelFields?.map((field) => [field.propertyName, field])),
    [modelFields]
  );

  return {
    isLoading,
    modelFields,
    modelFieldsMap
  };
};
