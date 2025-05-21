import { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { useAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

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
