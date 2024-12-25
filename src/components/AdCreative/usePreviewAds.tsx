import { useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useAdCreativeModel } from '#/src/components/AdCreative/useAdCreativeModel';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';

export const useFirstAds = (props) => {
  const { id, idAttr, disabled, adsAccounts, adBreakdownData, modelData } = props;

  const model = useAdCreativeModel({
    id,
    adsAccounts,
    breakdown: modelData?.config.breakdown && adBreakdownData[modelData.config.breakdown],
    modelData,
    assetType: adBreakdownData?.assetType
  });

  // fetch adId of first ad in the group
  const { data: firstAds, isLoading: isFirstAdsLoading } = useSimpleAdBreakdownResultQuery(
    model.id,
    useMemo<AdBreakdownSpecs>(
      () => ({
        ...model.modelData,
        pagination: { pageNumber: 0, pageSize: 1 },
        columns: [
          createBaseColumn(idAttr),
          createBaseColumn(Breakdown.AD_ACCOUNT_ID),
          createBaseColumn(Breakdown.AD_ACCOUNT_NAME),
          createBaseColumn(Breakdown.PLATFORM),
          modelData?.config.breakdown === Breakdown.DYNAMIC_IMAGE_ASSET
            ? createBaseColumn(Breakdown.DYNAMIC_IMAGE_HASH)
            : null,
          modelData?.config.breakdown === Breakdown.DYNAMIC_VIDEO_ASSET
            ? createBaseColumn(Breakdown.DYNAMIC_VIDEO_ID)
            : null
        ].filter(Boolean) as AdBreakdownSpecsColumn[]
      }),
      [model.modelData, modelData?.config.breakdown]
    ),
    ChartType.PREVIEW,
    {
      enabled: !adBreakdownData?.[idAttr],
      public: disabled,
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  );

  const firstAd = firstAds?.result?.[0] || adBreakdownData;

  return {
    model,
    firstAd,
    isFirstAdsLoading
  };
};

export const usePreviewAds = (props: {
  enabled?: boolean;
  publicMode?: boolean;
  model: AdBreakdownModel;
}) => {
  const { model, publicMode, enabled } = props;

  const {
    data: loadedAds,
    isError: isAdsError,
    isLoading: isAdsLoading
  } = useAdBreakdownResultQuery(model, ChartType.PREVIEW, {
    public: publicMode,
    enabled: Boolean(enabled),
    keepPreviousData: true,
    refetchOnWindowFocus: false
  });

  const ads = loadedAds?.result as AdCreative[];

  return {
    ads,
    isAdsError,
    isAdsLoading
  };
};
