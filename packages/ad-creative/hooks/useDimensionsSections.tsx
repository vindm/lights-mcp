import React, { useMemo } from 'react';
import { AdCreativeAssetType } from '#/packages/ad-creative/types/AdCreative';
import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field';
import {
  CREATIVE_MODEL_FIELDS,
  META_CREATIVE_MODEL_FIELDS
} from '#/packages/model-field/constants/modelFields';
import { getDimensionGroupName } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useGroupedDimensionModelFields } from '#/packages/model-field/hooks/useGroupedDimensionModelFields';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { classNames } from '#/packages/ui';
import { customSort } from '#/src/utils/custom-sort';

export const useDimensionsSections = (props) => {
  const { ad, idAttr, adsAccount, exclude, getSort = getSortByGroupName } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts([adsAccount].filter(Boolean));
  const dimensionsByGroups = useGroupedDimensionModelFields([adsAccount?.id].filter(Boolean), {
    include: [
      Breakdown.CAMPAIGN_ID,
      Breakdown.ADSET_ID,
      idAttr,
      Breakdown.FACEBOOK_PAGE_ID,
      Breakdown.AD_ACCOUNT_ID
    ],
    includeDynamic: ad?.assetType === AdCreativeAssetType.DYNAMIC_CREATIVE,
    exclude: [
      Breakdown.VIDEO_ASSET,
      Breakdown.IMAGE_ASSET,
      Breakdown.PLATFORM,
      Breakdown.CREATIVE,
      ...(ad?.assetType === AdCreativeAssetType.VIDEO
        ? ['aiImageCamera', 'aiImageHookTheme']
        : ad?.assetType === AdCreativeAssetType.IMAGE
          ? ['aiVideoCamera', 'aiVideoHookTheme']
          : []),
      ...(exclude || [])
    ]
  });

  const finalGroups = useMemo(
    () =>
      (Object.keys(dimensionsByGroups) as ModelFieldGroupName[]).map((groupName) => ({
        id: groupName,
        title:
          groupName === ModelFieldGroupName.AI_DIMENSION
            ? `Creative`
            : groupName === ModelFieldGroupName.CUSTOM_DIMENSION
              ? `${ModelFieldGroupName.CUSTOM_DIMENSION}`
              : getDimensionGroupName(groupName, adsAccount?.type),
        icon: getIconByGroupName(groupName, adsAccount?.type),
        items: customSort(
          dimensionsByGroups[groupName] as ModelField['groupName'][],
          getSort(groupName, adsAccount?.type),
          (a, b) => (modelFieldsMap?.get(a).index - modelFieldsMap.get(b).index > 0 ? 1 : -1)
        )
      })),
    [adsAccount?.type, dimensionsByGroups, modelFieldsMap]
  );

  return finalGroups;
};

const getIconByGroupName = (groupName: ModelFieldGroupName, accountType?: AdsAccount['type']) => {
  if (groupName === ModelFieldGroupName.CHANNEL_DIMENSION && accountType) {
    return (props) => {
      const Icon = PLATFORM_DECL[accountType]?.element;
      return <Icon {...props} className={classNames(props.className, '')} />;
    };
  } else {
    return null;
  }
};

export const getSortByGroupName = (groupName: ModelFieldGroupName, accountType: Platform) => {
  if (groupName === ModelFieldGroupName.CHANNEL_DIMENSION) {
    return accountType === Platform.META ? META_CREATIVE_MODEL_FIELDS : CREATIVE_MODEL_FIELDS;
  }
};
