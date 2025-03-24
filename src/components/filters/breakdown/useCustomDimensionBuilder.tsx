import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getModelFieldsQueryKey } from '#/packages/model-field/queries/useModelFieldsQuery';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { CustomDimension, CustomDimensionType } from '#/src/types/CustomDimension';
import { useCreateDimension } from './useCreateDimension';
import { useUpdateDimension } from './useUpdateDimension';
import {
  buildCompareDimensionDescription,
  buildCompareDimensionName
} from '../../CustomDimension/InlineForm/utils';

export const useCustomDimensionBuilder = (props: {
  adsAccountIds: AdsAccount['id'][];
  value: (Breakdown | Partial<CustomDimension>)[];
  onChange: (value: Partial<CustomDimension>) => void;
}) => {
  const { adsAccountIds, value, onChange, onCreated, onUpdated } = props;

  const queryClient = useQueryClient();

  const [customDimension, setCustomDimension] = useState<Partial<CustomDimension> | null>(null);
  const [customDimensionFormShown, setCustomDimensionFormShown] = useState(false);

  const handleAdd = useCallback(() => {
    setCustomDimension({});
    setCustomDimensionFormShown(true);
  }, []);

  const handleReset = useCallback(() => {
    setCustomDimension(null);
    setCustomDimensionFormShown(false);
  }, []);

  const onDimensionCreated = useCallback(
    (res: CustomDimension) => {
      queryClient.setQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(
        getModelFieldsQueryKey(adsAccountIds),
        (prev) => {
          return prev && prev.map.get(res.propertyName)
            ? prev
            : {
                list: [...(prev?.list || []), res],
                map: new Map(
                  [...(prev?.list || []), res].map((res, i) => [
                    res.propertyName,
                    { ...res, index: i }
                  ])
                )
              };
        }
      );

      const nextModelFieldsMap = queryClient.getQueryData<{
        list: ModelField[];
        map: ModelFieldsMap;
      }>(getModelFieldsQueryKey(adsAccountIds))?.map;

      setCustomDimension(null);
      onCreated?.(res.propertyName as Breakdown, {
        modelFieldsMap: nextModelFieldsMap
      });
    },
    [adsAccountIds, setCustomDimension, onCreated, queryClient]
  );

  const onDimensionUpdated = useCallback(
    (res: CustomDimension) => {
      queryClient.setQueryData<{ list: ModelField[]; map: ModelFieldsMap }>(
        getModelFieldsQueryKey(adsAccountIds),
        (prev) =>
          prev && prev.map.get(res.propertyName) === res
            ? prev
            : {
                list: (prev?.list || []).map((it) =>
                  it.propertyName === res.propertyName ? res : it
                ),
                map: new Map(
                  (prev?.list || [])
                    .map((it) => (it.propertyName === res.propertyName ? res : it))
                    .map((res, i) => [res.propertyName, { ...res, index: i }])
                )
              }
      );
      const nextModelFieldsMap = queryClient.getQueryData<{
        list: ModelField[];
        map: ModelFieldsMap;
      }>(getModelFieldsQueryKey(adsAccountIds))?.map;

      setCustomDimensionFormShown(false);
      onUpdated?.(res.propertyName as Breakdown, {
        modelFieldsMap: nextModelFieldsMap
      });
    },
    [adsAccountIds, onUpdated, queryClient]
  );

  const onSubmit = useCallback((values) => {
    setCustomDimensionFormShown(false);
  }, []);

  const handleCreate = useCreateDimension({
    onSubmit,
    onSuccess: onDimensionCreated
  });

  const handleUpdate = useUpdateDimension({
    onSubmit,
    onSuccess: onDimensionUpdated
  });

  const handleApplyNew = useCallback(
    (form: Partial<CustomDimension>) => {
      onChange({
        ...form,
        name: form.name || buildCompareDimensionName(form),
        description: buildCompareDimensionDescription(form),
        breakdownType: CustomDimensionType.GROUP_EXPRESSION
      });
    },
    [onChange]
  );

  return {
    customDimension,
    customDimensionFormShown,
    setCustomDimension,
    setCustomDimensionFormShown,
    handleAdd,
    handleReset,
    handleCreate,
    handleUpdate,
    handleApplyNew
  };
};
