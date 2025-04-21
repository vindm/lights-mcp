import { QueryClient } from '@tanstack/react-query';
import { ModelField, ModelFieldsMap } from '#/packages/model-field';

export const addModelFieldIntoQueryCache = (
  queryClient: QueryClient,
  queryKey: readonly unknown[],
  field: ModelField
) => {
  queryClient.setQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(queryKey, (prev) => {
    return prev && prev.map.get(field.propertyName)
      ? prev
      : {
          list: [...(prev?.list || []), field],
          map: new Map(
            [...(prev?.list || []), field].map((res, i) => [res.propertyName, { ...res, index: i }])
          )
        };
  });

  return queryClient.getQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(queryKey);
};

export const setModelFieldIntoQueryCache = (
  queryClient: QueryClient,
  queryKey: readonly unknown[],
  field: ModelField
) => {
  queryClient.setQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(queryKey, (prev) =>
    prev && prev.map.get(field.propertyName) === field
      ? prev
      : {
          list: (prev?.list || []).map((it) =>
            it.propertyName === field.propertyName ? field : it
          ),
          map: new Map(
            (prev?.list || [])
              .map((it) => (it.propertyName === field.propertyName ? field : it))
              .map((res, i) => [res.propertyName, { ...res, index: i }])
          )
        }
  );

  return queryClient.getQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(queryKey);
};
