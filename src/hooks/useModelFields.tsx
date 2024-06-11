import { useMemo } from 'react';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelField } from '#/src/types/ModelField';

export type ModelFieldsMap = Map<ModelField['propertyName'], ModelField>;
export const useModelFields = (
  adsAccountId?: AdsAccount['id']
): {
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
} => {
  const { data: modelFields } = useModelFieldsQuery(adsAccountId);

  const modelFieldsMap = useMemo<ModelFieldsMap | undefined>(
    () => modelFields && new Map(modelFields?.map((field) => [field.propertyName, field])),
    [modelFields]
  );

  return {
    modelFields,
    modelFieldsMap
  };
};
