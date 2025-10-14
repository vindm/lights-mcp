import { useMemo } from 'react';
import { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { useAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const usePreviewAds = (props: {
  enabled?: boolean;
  publicMode?: boolean;
  model: AdBreakdownModel;
  idAttr?: string;
}) => {
  const { model, publicMode, enabled, idAttr } = props;

  const parentBreakdowns = model.modelData?.config.breakdowns;

  const requestSpecs = useMemo(
    () => ({
      ...model,
      modelData: {
        ...model.modelData,
        columns: (
          [
            ...model.modelData.columns,
            idAttr,
            Breakdown.PLATFORM,
            Breakdown.AD_ACCOUNT_ID,
            Breakdown.AD_NAME,
            Breakdown.LANDING_PAGE,
            Breakdown.FACEBOOK_PAGE_ID,
            Breakdown.FACEBOOK_PAGE_NAME,
            Breakdown.CREATIVE,
            Breakdown.ASSET_TYPE,
            Breakdown.CALL_TO_ACTION_TYPE,
            Breakdown.HEADLINE,
            Breakdown.COPY,
            Breakdown.LIKES,
            Breakdown.COMMENTS,
            Breakdown.SHARES,
            Breakdown.AD_ACCOUNT_ID,
            Breakdown.AD_ACCOUNT_NAME,
            Breakdown.PLATFORM,
            Breakdown.ASSET_TYPE,
            parentBreakdowns?.includes(Breakdown.DYNAMIC_IMAGE_ASSET)
              ? Breakdown.DYNAMIC_IMAGE_HASH
              : null,
            parentBreakdowns?.includes(Breakdown.DYNAMIC_VIDEO_ASSET)
              ? Breakdown.DYNAMIC_VIDEO_ID
              : null
          ].filter(Boolean) as AdBreakdownSpecsColumn[]
        ).map(createBaseColumn) as AdBreakdownSpecsColumn[]
      }
    }),
    [model, idAttr, parentBreakdowns]
  );

  const {
    data: loadedAds,
    isError: isAdsError,
    isLoading: isAdsLoading
  } = useAdBreakdownResultQuery(requestSpecs, ChartType.PREVIEW, {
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
