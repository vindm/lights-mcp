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
    exclude: [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME],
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
          return [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
            field.propertyName as Breakdown
          )
            ? {
                id: field.propertyName,
                value: field.propertyName,
                label: 'Account name',
                group: field.groupName,
                tooltip: field.description,
                component: 'div',
                onClick: () => {
                  onChange?.(field.propertyName);
                }
              }
            : {
                id: field.propertyName,
                value: field.propertyName,
                label: field.name,
                group: field.groupName,
                tooltip: field.description,
                component: 'div',
                onClick: () => {
                  onChange?.(field.propertyName);
                },
                extra: isCustomDimension(field) ? (
                  <Button
                    icon={PencilSquareIcon}
                    color={'neutral'}
                    onPress={() => {
                      openEditModal?.(field.propertyName);
                      return;
                    }}
                    weight={'inline'}
                    className={
                      'cursor-pointer -mt-0.5 ml-2 group-hover:opacity-100 opacity-0 transition-opacity text-dark-600 hover:text-dark-950'
                    }
                    iconProps={{
                      className: 'w-4 h-4'
                    }}
                    tip={'Edit custom dimension'}
                  />
                ) : null
              };
        }),
    [modelFieldsMap, dimensionsByGroups, adsAccountType, onChange]
  );

  return dimensionOptions;
};
