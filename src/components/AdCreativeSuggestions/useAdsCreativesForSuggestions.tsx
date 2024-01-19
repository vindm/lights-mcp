import { useEffect, useMemo } from 'react';
import { useGetQueryResult } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { AdCreative } from '#/src/types/AdCreative';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdCreativeModel } from '#/src/hooks/useAdCreativeModel';

export const useAdsCreativesForSuggestions = (props: {
  currentAd: AdCreative;
  breakdown?: string;
  sort?: { field: string; direction: string }[];
  modelData: AdBreakdownModelValue | null;
}) => {
  const { currentAd, breakdown, sort, modelData } = props;

  const finalModelData = useMemo(
    () =>
      sort && modelData
        ? {
            ...modelData,
            sort
          }
        : null,
    [sort, modelData]
  );

  const model = useAdCreativeModel({
    breakdown,
    modelData: finalModelData
  });

  const {
    data: loadedData,
    isFetching,
    isLoading,
    isStale
  } = useGetQueryResult(model, ChartType.TABLE, { refetchOnWindowFocus: false });

  useEffect(() => {
    if (sort && model) {
      model?.setSorting?.(sort);
    }
  }, [sort]);

  const topAds = useMemo(() => {
    const ads = loadedData?.result;
    const sortField = sort?.[0].field;
    const res = [];

    if (ads?.length) {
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
