import { useMemo } from 'react';
import {
  AD_ID_BY_PLATFORM,
  PLATFORM_DECL,
  Platform
} from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useGroupedDimensionModelFields } from '#/packages/model-field/hooks/useGroupedDimensionModelFields';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import type { SelectProps } from '#/packages/ui';
import { IMenuItem, IMenuItemsGroup } from '#/packages/ui';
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
  adsAccounts?: AdsAccount[];
  exclude?: string[];
}) => {
  const { adsAccounts, withAdId, exclude } = props;
  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);
  const adsAccountType = adsAccounts?.[0]?.type;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const dimensionsByGroups = useGroupedDimensionModelFields(adsAccountIds, {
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
            id: field.propertyName,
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
