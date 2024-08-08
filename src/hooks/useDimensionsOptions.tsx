import { useMemo } from 'react';
import type { SelectProps } from '#/packages/ui';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ModelFieldType } from '#/src/types/ModelField';

export const useDimensionsOptions = (props: { adsAccountId?: AdsAccount['id'] }) => {
  const { modelFields } = useModelFields(props.adsAccountId);

  const dimensionOptions = useMemo<SelectProps['options']>(() => {
    return [
      ...(modelFields || []).filter(
        (it) =>
          it.visible && [ModelFieldType.CUSTOM_DIMENSION].filter(Boolean).includes(it.fieldType)
      ),
      ...(modelFields || []).filter(
        (it) => it.visible && [ModelFieldType.DIMENSION].filter(Boolean).includes(it.fieldType)
      )
    ].map((it) => ({
      value: it.propertyName,
      label: it.name,
      tooltip: it.description,
      group: it.fieldType
    }));
  }, [modelFields]);

  return dimensionOptions;
};
