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
import {
  ModelField,
  ModelFieldGroupName,
  ModelFieldType
} from '#/packages/model-field/types/ModelField';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { type IMenuItem, firstLetterUp } from '#/packages/ui';
import { useCustomBreakdownQuery } from '#/src/components/CustomDimension/useCustomDimensionsQuery';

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
  excludeTypes?: ModelFieldType[];
  excludeGroups?: ModelFieldGroupName[];
}) => {
  const { adsAccounts, withAdId, exclude, excludeTypes, excludeGroups } = props;
  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);
  const adsAccountType = adsAccounts?.[0]?.type;

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const { data: customBreakdowns } = useCustomBreakdownQuery();

  const dimensionsByGroups = useGroupedDimensionModelFields(adsAccountIds, {
    includeDynamic: true,
    excludeTypes,
    excludeGroups,
    exclude: useMemo(() => [...(exclude || []), Breakdown.AD_ACCOUNT_NAME], [exclude]),
    include: useMemo(
      () =>
        [
          modelFieldsMap?.has(Breakdown.AD_ACCOUNT_ID) &&
          adsAccounts?.length &&
          adsAccounts?.length > 1
            ? Breakdown.AD_ACCOUNT_ID
            : null,
          withAdId && adsAccountType ? AD_ID_BY_PLATFORM[adsAccountType] || Breakdown.AD_ID : null
        ].filter(Boolean),
      [modelFieldsMap, adsAccounts, withAdId, adsAccountType, excludeTypes, excludeGroups]
    )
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
            label: firstLetterUp(getGroupingLabel(field, { customBreakdowns })),
            group: field.groupName,
            tooltip:
              field.description ||
              ([Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
                field.propertyName as Breakdown
              ) &&
                'Group together ads with the same ad account')
          };
        }),
    [modelFieldsMap, dimensionsByGroups, customBreakdowns]
  );

  return dimensionOptions;
};
