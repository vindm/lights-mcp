import { useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementFields } from '#/packages/model-field/utils';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsSort
} from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const useAdsCreativesForSuggestions = (props: {
  model: AdBreakdownModel;
  disabled?: boolean;
  currentAd?: AdCreative;
  sort?: AdBreakdownSpecsSort[];
}) => {
  const { model: baseModel, currentAd, disabled, sort } = props;
  const modelData = baseModel.modelData;

  const { modelFields } = useModelFieldsByAdsAccountIds(modelData.config.adsAccountIds);

  const finalModelData = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      sort && modelData
        ? {
            ...modelData,
            pagination: {
              pageNumber: 0,
              pageSize: 3
            },
            config: {
              ...modelData.config,
              timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
              period: null,
              sort,
              dynamicFilters: [
                {
                  operator: LOGICAL_OPERATOR.AND,
                  conditions: [
                    {
                      propertyName: 'adId',
                      operator: STRING_COMPARISON.NOT_EQUALS,
                      value: currentAd?.adId as string
                    }
                  ]
                }
              ]
            },
            columns: [
              ...modelData.columns,
              createBaseColumn('largeThumbnailUrl'),
              ...getMeasurementFields(modelFields).map((field) =>
                createBaseColumn(field.propertyName)
              )
            ] as AdBreakdownSpecsColumn[]
          }
        : undefined,
    [sort, modelData]
  );

  const {
    data: loadedData,
    isFetching,
    isLoading,
    isStale
  } = useSimpleAdBreakdownResultQuery(baseModel.id, finalModelData, ChartType.PREVIEW, {
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    public: disabled
  });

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
    isLoading: isLoading && !isStale,
    isFetching
  };
};
