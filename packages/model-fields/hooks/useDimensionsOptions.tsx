import { useMemo } from 'react';
import { useGroupedDimensionModelFields } from '#/packages/model-fields/hooks/useGroupedDimensionModelFields';
import { useModelFields } from '#/packages/model-fields/hooks/useModelFields';
import { ModelField, ModelFieldGroupName } from '#/packages/model-fields/types/ModelField';
import type { SelectProps } from '#/packages/ui';
import { AD_ID_BY_PLATFORM, PLATFORM_DECL } from '#/src/constants/Platform';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';

export const getDimensionGroupName = (groupName, adsAccountType) => {
  return (
    {
      [ModelFieldGroupName.CHANNEL_DIMENSION]: PLATFORM_DECL[adsAccountType]?.name
    }[groupName] || groupName
  );
};

export const useDimensionsOptions = (props: {
  withAdId?: boolean;
  adsAccountId?: AdsAccount['id'];
  exclude?: string[];
}) => {
  const { adsAccountId, withAdId, exclude } = props;
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const adsAccount = useWorkspaceAdsAccount(adsAccountId);
  const adsAccountType = adsAccount?.type;

  const dimensionsByGroups = useGroupedDimensionModelFields(adsAccountId, {
    includeDynamic: true,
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
        .map((field) => {
          return {
            value: field.propertyName,
            label: field.name,
            group: field.groupName,
            tooltip: field.description,
            collapsible: true
          };
        }),
    [modelFieldsMap, dimensionsByGroups, adsAccountType]
  );

  return dimensionOptions;
};
