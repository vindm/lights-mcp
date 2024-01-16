import { useMemo } from 'react';
import deepClone from 'deep-clone';
import { useGetQueryResult, useModelFieldsQuery } from '#/src/api/datamodel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { AdCreative } from '#/src/components/AdCreative/types';

const vizAttributes = [
  'adName',
  'adsetName',
  'campaignName',
  'facebookPageName',
  'body',
  'title',
  'action',
  'landingPage'
];

export const useAdsCreatives = (props: {
  data: any;
  modelData: AdBreakdownModelValue | null;
}): { ads: AdCreative[]; model: AdBreakdownModel; isLoading?: boolean; isFetching?: boolean } => {
  const { data, modelData } = props;
  const { data: modelFields } = useModelFieldsQuery(modelData?.adsAccountId);

  const input = useMemo(() => {
    return data && modelData && modelFields?.length
      ? deepClone({
          ...modelData,
          selectedChartType: ChartType.TABLE,
          breakdown: Breakdown.AD_ID,
          filters: [
            {
              operator: 'AND',
              conditions: [
                {
                  fieldName: modelData.breakdown,
                  operator: 'EQUALS',
                  value: data[modelData.breakdown]
                }
              ]
            }
          ],
          vizMeasurements: {
            [ChartType.TABLE]:
              [
                'spend',
                'clicks',
                'reach',
                'comments',
                'cpc',
                'cpl',
                'cpm',
                'cppe',
                'cpplead',
                'cppurchase',
                'ctr',
                'impressions',
                'landingPageViews',
                'linkClicks',
                'postEngagements',
                'postReactions',

                'video15sWatched',
                'video30sWatched',
                'videoP100Watched',
                'videoP25Watched',
                'videoP50Watched',
                'videoP75Watched',
                'videoP95Watched',
                'videoViews'
              ] ||
              modelFields
                .map((item) => item.propertyName)
                .filter((item) => !vizAttributes.includes(item))
          },
          vizAttributes: {
            [ChartType.TABLE]: vizAttributes
          }
        })
      : null;
  }, [data, modelData, modelFields]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  const {
    data: loadedData,
    isFetching,
    isLoading
  } = useGetQueryResult(model, ChartType.TABLE, { keepPreviousData: true });

  return { ads: (loadedData?.result || []) as AdCreative[], model, isLoading, isFetching };
};
