import { format } from 'date-fns';
import { getVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/utils';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '#/src/components/visualizations/utils';

export const compileVisualizationRequestParams = (
  modelData: Partial<AdBreakdownSpecs>
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  const columns = getVisualizationColumns(modelData) || [];
  const config = modelData.config;

  const customBreakdowns = modelData.config?.breakdowns?.filter(
    (br) => br && typeof br !== 'string'
  );
  const finalColumns = columns
    ?.map((col) => {
      const customBreakdown = customBreakdowns?.find((br) => br.propertyName === col.propertyName);

      if (customBreakdown) {
        return {
          ...col,
          customBreakdown: customBreakdown.expressions.map((expr) => ({
            groupName: expr.groupName,
            rules: expr.rules.map((rule) => rule.conditions).flat()
          }))
        };
      }

      return col;
    })
    .sort((a, b) => (a.propertyName > b.propertyName ? 1 : -1));

  return {
    fields: finalColumns,
    config: {
      adsAccountIds: config?.adsAccountIds,
      filters: [...(config?.dynamicFilters || config?.filters || [])].filter(Boolean),
      sort: config?.sort || [],
      dateRange: config?.period || null,
      timeRangeType: config?.timeRangeType,
      pageNumber: 0,
      pageSize:
        modelData?.visualization?.config?.['X']?.[0]?.numberAdsLoaded ||
        DEFAULT_SELECTED_ITEMS_COUNT,
      currentDate,
      convertToCurrency: config?.convertToCurrency,
      metricPreset: config?.metricPreset,
      customSince: config?.customSince,
      customLast: config?.customLast,
      compareTo: config?.compareTo
    }
  };
};
