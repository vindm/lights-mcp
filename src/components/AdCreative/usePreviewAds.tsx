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
  const parentBreakdowns = modelData?.config.breakdowns;

  const model = useAdCreativeModel({
    id,
    adsAccounts,
    modelData,
    adBreakdownData
  });

  const requestSpecs = useMemo<AdBreakdownSpecs>(
    () => ({
      ...model.modelData,
      pagination: { pageNumber: 0, pageSize: 1 },
      columns: [
        idAttr,
        Breakdown.AD_ACCOUNT_ID,
        Breakdown.AD_ACCOUNT_NAME,
        Breakdown.PLATFORM,
        parentBreakdowns?.includes(Breakdown.DYNAMIC_IMAGE_ASSET) && Breakdown.DYNAMIC_IMAGE_HASH,
        parentBreakdowns?.includes(Breakdown.DYNAMIC_VIDEO_ASSET) && Breakdown.DYNAMIC_VIDEO_ID
      ]
        .filter(Boolean)
        .map(createBaseColumn) as AdBreakdownSpecsColumn[]
    }),
    [idAttr, model.modelData, parentBreakdowns]
  );

  // fetch adId of first ad in the group id adBreakdownData is not enough
  const { data: firstAds, isLoading: isFirstAdsLoading } = useSimpleAdBreakdownResultQuery(
    model.id,
    requestSpecs,
    ChartType.PREVIEW,
    {
      enabled: requestSpecs.columns.some((c) => !adBreakdownData?.[c.propertyName]),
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
