import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';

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
