import { useMemo } from 'react';
import type { SelectProps } from '#/packages/ui';
import { AD_ID_BY_PLATFORM, PLATFORM_DECL } from '#/src/constants/Platform';
import { useGroupedDimensionModelFields } from '#/src/hooks/ModelField/useGroupedDimensionModelFields';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldGroupName } from '#/src/types/ModelField';
import { isAIDimension } from '#/src/utils/model-fields';

export const getDimensionGroupName = (groupName, adsAccountType) => {
  return (
    {
      [ModelFieldGroupName.CHANNEL_DIMENSION]: PLATFORM_DECL[adsAccountType]?.name,
      [ModelFieldGroupName.AI_DIMENSION]: 'AI-generated',
      [ModelFieldGroupName.CUSTOM_DIMENSION]: 'Custom'
    }[groupName] || groupName
  );
};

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
          group: getDimensionGroupName(field.groupName, adsAccountType),
          tooltip: field.description,
          collapsible: true
        })),
    [modelFieldsMap, dimensionsByGroups]
  );

  return dimensionOptions;
};
