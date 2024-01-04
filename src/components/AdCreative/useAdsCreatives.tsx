import { useMemo } from 'react';
import deepClone from 'deep-clone';
import { useGetQueryResult } from '#/src/api/datamodel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useAdsCreatives = (props: {
  data: any;
  modelData: AdBreakdownModelValue | null;
}): { items: any[]; model: AdBreakdownModel } => {
  const { data, modelData } = props;

  const input = useMemo(() => {
    return data && modelData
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
          vizAttributes: {
            [ChartType.TABLE]: [
              'adName',
              'adsetName',
              'campaignName',
              'facebookPageName',
              'body',
              'title',
              'action',
              'landingPage'
            ]
          }
        })
      : null;
  }, [data, modelData]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);
  const { data: loadedData } = useGetQueryResult(model, ChartType.TABLE);

  return { items: loadedData?.result || [], model };
};
