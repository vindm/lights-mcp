import { useMemo } from 'react';
import type { SelectProps } from '#/packages/ui';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelFieldType } from '#/src/types/ModelField';

const groupHeaders: Record<string, string> = {
  [ModelFieldType.DIMENSION]: 'Channel dimensions',
  [ModelFieldType.CUSTOM_DIMENSION]: 'Custom dimensions'
};

export const useDimensionsOptions = (props: { adsAccountId?: AdsAccount['id'] }) => {
  const { data: modelFields } = useModelFieldsQuery(props.adsAccountId);

  const dimensionOptions = useMemo<SelectProps['options']>(() => {
    return (modelFields || [])
      .filter(
        (it) =>
          it.visible &&
          [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION]
            .filter(Boolean)
            .includes(it.fieldType)
      )
      .map((it) => ({
        value: it.propertyName,
        label: it.name,
        tooltip: it.description,
        group: groupHeaders[it.fieldType]
      }));
  }, [modelFields]);

  return dimensionOptions;
};
