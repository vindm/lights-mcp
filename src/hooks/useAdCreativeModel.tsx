import { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';
import { Breakdown } from '#/src/types/Breakdown';
import { DIMENSION_MODEL_FIELDS, NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsFilter
} from '#/src/types/AdBreakdownModel';
import { ModelFieldType } from '#/src/types/ModelField';
import type { ModelField } from '#/src/types/ModelField';
import type { ContentItem } from '#/src/types/ContentItem';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { useAdBreakdownModel } from './AdBreakdownModel/useAdBreakdownModel';
import { createBaseColumn } from './AdBreakdownModel/utils/columns';

const createAdCreativeModelSpecs = (
  breakdown: Breakdown | undefined,
  modelData: AdBreakdownSpecs,
  modelFields: ModelField[]
): AdBreakdownSpecs =>
  structuredClone({
    ...modelData,
    config: {
      ...modelData.config,
      breakdown: Breakdown.AD_ID,
      selectedVisualization: ChartType.TABLE,
      filters: [
        breakdown && {
          operator: 'AND',
          conditions: [
            {
              propertyName: modelData.config.breakdown,
              operator: 'EQUALS',
              value: breakdown
            }
          ]
        }
      ].filter(Boolean) as AdBreakdownSpecsFilter[]
    },
    columns: [
      ...modelFields
        .filter(
          (item) =>
            item.fieldType !== ModelFieldType.CUSTOM_DIMENSION &&
            !NOT_MEASURABLE_MODEL_FIELDS.includes(item.propertyName)
        )
        .map((item) => item.propertyName)
        .map(createBaseColumn),
      ...[Breakdown.AD_ID, ...DIMENSION_MODEL_FIELDS].filter(Boolean).map(createBaseColumn)
    ],
    visualizations: {
      ...modelData.visualizations
    }
  });

export const useAdCreativeModel = (props: {
  id: ContentItem['id'];
  breakdown?: Breakdown;
  modelData?: AdBreakdownSpecs;
}): AdBreakdownModel => {
  const { id, breakdown, modelData } = props;
  const { data: modelFields } = useModelFieldsQuery(modelData?.config.adsAccountId);

  const input = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      modelData && modelFields?.length
        ? createAdCreativeModelSpecs(breakdown, modelData, modelFields)
        : undefined,
    [breakdown, modelData, modelFields]
  );

  return useAdBreakdownModel(id, input);
};
