import { format } from 'date-fns';
import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const compileVisualizationRequestParams = (
  modelData: AdBreakdownSpecs
): DynamicAdBreakdownSpecs => {
  const config = modelData.config;
  const columns = getVisualizationColumns(modelData);
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  return {
    fields: [...columns].sort((a, b) => (a.propertyName > b.propertyName ? 1 : -1)),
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
