import { format } from 'date-fns';
import { getLimitedVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const compileVisualizationRequestParams = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');
  const columns = getLimitedVisualizationColumns(modelData, selectedChart);
  const config = modelData.config;

  return {
    fields: columns,
    config: {
      adsAccountId: config.adsAccountId,
      filters: [
        ...(config.dynamicFilters || []),
        config.selectedRows
          ? {
              operator: 'AND',
              conditions: [
                {
                  propertyName: config.breakdown,
                  operator: 'IN',
                  value: config.selectedRows.length > 0 ? config.selectedRows : ['none']
                }
              ]
            }
          : null
      ].filter(Boolean),
      sort: config.sort,
      dateRange: config.period,
      timeRangeType: config.timeRangeType,
      currentDate
    }
  };
};
