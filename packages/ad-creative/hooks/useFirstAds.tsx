import { useMemo } from 'react';
import { useAdCreativeModel } from '#/packages/ad-creative/hooks/useAdCreativeModel';
import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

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
        Breakdown.ASSET_TYPE,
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
