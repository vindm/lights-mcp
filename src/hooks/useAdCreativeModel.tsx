import { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { DIMENSION_MODEL_FIELDS, NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { useAdBreakdownModel } from './AdBreakdownModel/useAdBreakdownModel';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const useAdCreativeModel = (props: {
  breakdown?: string;
  modelData?: AdBreakdownModelValue;
}): AdBreakdownModel => {
  const { breakdown, modelData } = props;
  const { data: modelFields } = useModelFieldsQuery(modelData?.adsAccountId);

  const input = useMemo(() => {
    if (!modelData || !modelFields?.length) {
      return null;
    }

    return {
      ...modelData,
      selectedChartType: ChartType.TABLE,
      breakdown: Breakdown.AD_ID,
      filters: breakdown
        ? [
            {
              operator: 'AND',
              conditions: [
                {
                  fieldName: modelData.breakdown,
                  operator: 'EQUALS',
                  value: breakdown
                }
              ]
            }
          ]
        : [],
      vizMeasurements: {
        ...modelData.vizMeasurements,
        [ChartType.TABLE]: modelFields
          .map((item) => item.propertyName)
          .filter((item) => !NOT_MEASURABLE_MODEL_FIELDS.includes(item as Breakdown))
      },
      vizAttributes: {
        ...modelData.vizAttributes,
        [ChartType.TABLE]: DIMENSION_MODEL_FIELDS
      }
    };
  }, [breakdown, modelData, modelFields]);

  const model = useAdBreakdownModel(input);

  return model;
};
