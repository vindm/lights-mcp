import { useEffect, useMemo } from 'react';
import { useAdCreativeModel } from '#/src/components/AdCreative/useAdCreativeModel';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsSort
} from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';

export const useAdsCreativesForSuggestions = (props: {
  model: AdBreakdownModel;
  disabled?: boolean;
  currentAd?: AdCreative;
  sort?: AdBreakdownSpecsSort[];
}) => {
  const { model: baseModel, currentAd, disabled, sort } = props;
  const modelData = baseModel.modelData;

  const finalModelData = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      sort && modelData
        ? {
            ...modelData,
            config: { ...modelData.config, sort, filters: [] }
          }
        : undefined,
    [sort, modelData]
  );

  const model = useAdCreativeModel({
    id: baseModel.id,
    adsAccount: baseModel.adsAccount,
    modelData: finalModelData
  });

  const {
    data: loadedData,
    isFetching,
    isLoading,
    isStale
  } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    refetchOnWindowFocus: false,
    public: disabled
  });

  useEffect(() => {
    if (sort && model) {
      model?.setSorting?.(sort);
    }
  }, [sort]);

  const topAds = useMemo(() => {
    const ads = loadedData?.result;
    const sortField = sort?.[0].propertyName;
    const res = [];

    if (currentAd && ads?.length) {
      for (let i = 0; i < ads.length; i++) {
        if ((!sortField || ads[i][sortField] !== 0) && currentAd.adId !== ads[i].adId) {
          res.push(ads[i]);
          if (res.length > 2) {
            break;
          }
        }
      }
    }

    return res;
  }, [loadedData?.result, sort]);

  return {
    ads: topAds as AdCreative[],
    model,
    isLoading: isLoading && !isStale,
    isFetching
  };
};
