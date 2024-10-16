import { format } from 'date-fns';
import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const compileVisualizationRequestParams = (
  modelData: Partial<AdBreakdownSpecs>
): DynamicAdBreakdownSpecs => {
  const config = modelData.config;
  const columns = getVisualizationColumns(modelData) || [];
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  return {
    fields: [...columns].sort((a, b) => (a.propertyName > b.propertyName ? 1 : -1)),
    config: {
      adsAccountIds: config?.adsAccountIds,
      // @ts-expect-error - TS doesn't know that selectedVisualization is a valid property
      filters: [
        ...(config?.dynamicFilters || []),
        config?.selectedRows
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
      sort: config?.sort || [],
      dateRange: config?.period || null,
      timeRangeType: config?.timeRangeType,
      currentDate
    }
  };
};
