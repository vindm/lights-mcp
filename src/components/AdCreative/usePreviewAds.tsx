import { useEffect, useMemo, useState } from 'react';
import { useAdCreativeModel } from '#/src/components/AdCreative/useAdCreativeModel';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import {
  useAdBreakdownResultQuery,
  useSimpleAdBreakdownResultQuery
} from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';

export const usePreviewAds = (props) => {
  const { id, idAttr, disabled, adsAccount, adBreakdownData, modelData } = props;

  const model = useAdCreativeModel({
    id,
    adsAccount,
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
        columns: [createBaseColumn(idAttr)]
      }),
      [model.modelData]
    ),
    ChartType.PREVIEW,
    {
      enabled: !adBreakdownData?.[idAttr],
      public: disabled,
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  );

  // fetch main data of all ads in the group
  const {
    data: loadedAds,
    isError: isAdsError,
    isLoading: isAdsLoading
  } = useAdBreakdownResultQuery(model, ChartType.PREVIEW, {
    public: disabled,
    enabled: Boolean(adBreakdownData?.[idAttr] || firstAds),
    keepPreviousData: true,
    refetchOnWindowFocus: false
  });

  const ads = loadedAds?.result as AdCreative[];
  const firstAdId = firstAds?.result?.[0]?.[idAttr] || loadedAds?.result?.[0]?.[idAttr];

  const [adId, setAdId] = useState<string | undefined>(
    firstAdId || adBreakdownData?.[idAttr] || undefined
  );

  useEffect(() => {
    if (!adId && firstAdId) {
      setAdId(firstAdId);
    }
  }, [firstAdId]);

  const adIndex = ads?.findIndex((item) => item[idAttr] === adId);
  const ad = ads?.[adIndex];

  return {
    ad,
    ads,
    isAdsError,
    isAdsLoading: isAdsLoading || isFirstAdsLoading,
    adId,
    setAdId
  };
};
