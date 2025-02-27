import { format } from 'date-fns';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '#/src/components/visualizations/utils';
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
      filters: [...(config?.dynamicFilters || [])].filter(Boolean),
      sort: config?.sort || [],
      dateRange: config?.period || null,
      timeRangeType: config?.timeRangeType,
      pageNumber: 0,
      pageSize:
        modelData?.visualization?.config?.['X']?.[0]?.numberAdsLoaded ||
        DEFAULT_SELECTED_ITEMS_COUNT,
      currentDate,
      convertToCurrency: config?.convertToCurrency,
      customSince: config?.customSince,
      customLast: config?.customLast,
      compareTo: config?.compareTo
    }
  };
};
