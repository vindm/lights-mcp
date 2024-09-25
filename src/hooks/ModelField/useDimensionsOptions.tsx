import { useMemo } from 'react';
import type { SelectProps } from '#/packages/ui';
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { useGroupedDimensionModelFields } from '#/src/hooks/ModelField/useGroupedDimensionModelFields';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField } from '#/src/types/ModelField';
import { isAIDimension } from '#/src/utils/model-fields';

export const useDimensionsOptions = (props: {
  withAdId?: boolean;
  adsAccountId?: AdsAccount['id'];
  adsAccountType?: AdsAccount['type'];
  exclude?: string[];
}) => {
  const { adsAccountId, adsAccountType, withAdId, exclude } = props;
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const dimensionsByGroups = useGroupedDimensionModelFields(adsAccountId, {
    include:
      withAdId && adsAccountType
        ? [AD_ID_BY_PLATFORM[adsAccountType] || Breakdown.AD_ID]
        : undefined
  });

  const dimensionOptions = useMemo<SelectProps['options']>(
    () =>
      Object.values(dimensionsByGroups || {})
        .flat()
        .map((key) => modelFieldsMap?.get(key) as ModelField)
        .map((field) => ({
          value: field.propertyName,
          label: isAIDimension(field) ? field.name.replace('[AI] ', '') : field.name,
          tooltip: field.description,
          group: `${field.groupName} dimensions`,
          collapsible: true
        })),
    [modelFieldsMap, dimensionsByGroups]
  );

  return dimensionOptions;
};
