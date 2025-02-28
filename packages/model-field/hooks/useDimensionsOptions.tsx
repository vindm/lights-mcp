import { PencilSquareIcon } from '@heroicons/react/24/outline';
import { useMemo } from 'react';
import {
  AD_ID_BY_PLATFORM,
  PLATFORM_DECL,
  Platform
} from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useGroupedDimensionModelFields } from '#/packages/model-field/hooks/useGroupedDimensionModelFields';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { Button, type IMenuItem } from '#/packages/ui';
import { isCustomDimension } from '../utils';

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
  onChange?: (value: string) => void;
  openEditModal?: (fieldPropertyName: string) => void;
}) => {
  const { adsAccounts, withAdId, exclude, onChange, openEditModal } = props;
  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);
  const adsAccountType = adsAccounts?.[0]?.type;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const dimensionsByGroups = useGroupedDimensionModelFields(adsAccountIds, {
    includeDynamic: true,
    exclude: [...(exclude || []), Breakdown.AD_ACCOUNT_NAME],
    include: [
      modelFieldsMap?.has(Breakdown.AD_ACCOUNT_ID) && adsAccounts?.length && adsAccounts?.length > 1
        ? Breakdown.AD_ACCOUNT_ID
        : null,
      withAdId && adsAccountType ? AD_ID_BY_PLATFORM[adsAccountType] || Breakdown.AD_ID : null
    ].filter(Boolean)
  });

  const dimensionOptions = useMemo<IMenuItem[]>(
    () =>
      Object.values(dimensionsByGroups || {})
        .flat()
        .map((key) => modelFieldsMap?.get(key as string) as ModelField)
        .filter(Boolean)
        .map((field) => {
          return {
            id: field.propertyName,
            value: field.propertyName,
            label: [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
              field.propertyName as Breakdown
            )
              ? 'Account name'
              : field.name,
            group: field.groupName,
            tooltip:
              field.description ||
              ([Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
                field.propertyName as Breakdown
              ) &&
                'Group together ads with the same ad account'),
            actions: isCustomDimension(field) ? (
              <Button
                icon={PencilSquareIcon}
                color={'neutral'}
                onClick={(e) => {
                  console.log('onClick', e);
                  e.pointerType = 'virtual';
                  e.stopPropagation();
                  return;
                }}
                onPress={(e) => {
                  console.log('onPress', e);
                  e.pointerType = 'virtual';
                  e.button = 1;
                  return;
                }}
                onPressStart={(e) => {
                  console.log('onPressStart', e);
                  e.pointerType = 'virtual';
                  e.button = 1;

                  openEditModal?.(field.propertyName);
                  return;
                }}
                onPressUp={(e) => {
                  console.log('onPressUp', e);
                  e.pointerType = 'virtual';
                  e.button = 1;
                }}
                onPressEnd={(e) => {
                  console.log('onPressEnd', e);
                  e.pointerType = 'virtual';
                  e.button = 1;
                }}
                onPressChange={(e) => {
                  console.log('onPressChange', e);
                  e.pointerType = 'virtual';
                  e.button = 1;
                }}
                weight={'inline'}
                className={
                  'cursor-pointer -mt-0.5 group-hover/menu-item:opacity-100 opacity-0 text-dark-600 hover:text-dark-950'
                }
                iconProps={{
                  className: 'w-4 h-4'
                }}
                tip={{ content: 'Edit custom dimension', positionStrategy: 'fixed' }}
              />
            ) : null
          };
        }),
    [modelFieldsMap, dimensionsByGroups, adsAccountType, onChange]
  );

  return dimensionOptions;
};
