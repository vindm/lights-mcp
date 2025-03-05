import { useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useAdCreativeModel } from '#/src/components/AdCreative/useAdCreativeModel';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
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
