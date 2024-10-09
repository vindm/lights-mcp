import { useMemo } from 'react';
import {
  AD_ID_BY_PLATFORM,
  PLATFORM_DECL,
  Platform
} from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useGroupedDimensionModelFields } from '#/packages/model-field/hooks/useGroupedDimensionModelFields';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import type { SelectProps } from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { Breakdown } from '#/src/types/Breakdown';

export const getDimensionGroupName = (groupName: string, adsAccountType: Platform) => {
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
        .map((key) => modelFieldsMap?.get(key as string) as ModelField)
        .filter(Boolean)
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
