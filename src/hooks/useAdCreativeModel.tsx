import { useMemo } from 'react';
import deepClone from 'deep-clone';
import { useModelFieldsQuery } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { DIMENSION_MODEL_FIELDS, NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdDetailedBreakdownModel } from '#/src/hooks/useAdDetailedBreakdownModel';

export const useAdCreativeModel = (props: {
  breakdown?: string;
  modelData: AdBreakdownModelValue | null;
}): AdBreakdownModel => {
  const { breakdown, modelData } = props;
  const { data: modelFields } = useModelFieldsQuery(modelData?.adsAccountId);

  const input = useMemo(() => {
    return modelData && modelFields?.length
      ? deepClone({
          ...modelData,
          selectedChartType: ChartType.TABLE,
          breakdown: Breakdown.AD_ID,
          filters: [
            breakdown
              ? {
                  operator: 'AND',
                  conditions: [
                    {
                      fieldName: modelData.breakdown,
                      operator: 'EQUALS',
                      value: breakdown
                    }
                  ]
                }
              : null
          ].filter(Boolean),
          vizMeasurements: {
            [ChartType.TABLE]: modelFields
              .map((item) => item.propertyName)
              .filter((item) => !NOT_MEASURABLE_MODEL_FIELDS.includes(item as Breakdown))
          },
          vizAttributes: {
            [ChartType.TABLE]: DIMENSION_MODEL_FIELDS
          }
        })
      : null;
  }, [breakdown, modelData, modelFields]);

  const model = useAdDetailedBreakdownModel(input, () => undefined);

  return model;
};
