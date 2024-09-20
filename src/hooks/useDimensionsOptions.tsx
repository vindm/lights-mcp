import { useMemo } from 'react';
import type { SelectProps } from '#/packages/ui';
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelFieldType } from '#/src/types/ModelField';

export const useDimensionsOptions = (props: {
  withAdId?: boolean;
  adsAccountId?: AdsAccount['id'];
  adsAccountType?: AdsAccount['type'];
  exclude?: string[];
}) => {
  const { adsAccountId, adsAccountType, withAdId, exclude } = props;
  const { modelFields } = useModelFields(adsAccountId);

  const dimensionOptions = useMemo<SelectProps['options']>(() => {
    return [
      ...(modelFields || [])
        .filter(
          (it) =>
            it.visible && [ModelFieldType.CUSTOM_DIMENSION].filter(Boolean).includes(it.fieldType)
        )
        .filter((item) => !exclude?.includes(item.propertyName)),
      ...(modelFields || [])
        .filter((it) =>
          [ModelFieldType.DIMENSION].filter(Boolean).includes(it.fieldType)
            ? it.visible ||
              (withAdId &&
                adsAccountType &&
                it.propertyName === (AD_ID_BY_PLATFORM[adsAccountType] || Breakdown.AD_ID))
            : false
        )
        .filter((item) => !exclude?.includes(item.propertyName))
    ].map((it) => ({
      value: it.propertyName,
      label: it.name,
      tooltip: it.description,
      group: it.fieldType
    }));
  }, [modelFields, withAdId, adsAccountType]);

  return dimensionOptions;
};
