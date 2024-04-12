import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import {
  createBaseColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const createDetailedBreakdownModelSpecs = (
  data: any,
  modelValue: AdBreakdownSpecs
): AdBreakdownSpecs =>
  structuredClone({
    pagination: {
      pageNumber: 0,
      pageSize: 10
    },
    config: {
      ...modelValue.config,
      selectedRows: undefined,
      selectedVisualization: ChartType.BAR,
      breakdown: Breakdown.AD_ID,
      dynamicFilters: [
        {
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: modelValue.config.breakdown,
              operator: STRING_COMPARISON.EQUALS,
              value: data[modelValue.config.breakdown]
            }
          ]
        }
      ]
    },
    columns: [
      ...[
        Breakdown.AD_ID,
        Breakdown.AD_NAME,
        Breakdown.ADSET_NAME,
        Breakdown.CAMPAIGN_NAME,
        Breakdown.FACEBOOK_PAGE_NAME
      ].map(createBaseColumn),
      ...modelValue.columns.filter((col) => col.propertyName !== modelValue.config.breakdown)
    ],
    visualizations: Object.entries(modelValue.visualizations).reduce(
      (acc, [chartType, data]) => ({
        ...acc,
        [chartType]: {
          ...data,
          columns: [
            ...[
              Breakdown.AD_NAME,
              Breakdown.ADSET_NAME,
              Breakdown.CAMPAIGN_NAME,
              Breakdown.FACEBOOK_PAGE_NAME
            ].map(createSeriesAxisColumn),
            ...data.columns.filter((col) => col.propertyName !== modelValue.config.breakdown)
          ]
        }
      }),
      {} as AdBreakdownSpecs['visualizations']
    )
  });
