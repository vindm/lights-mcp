import { format } from 'date-fns';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';

export const compileColumnsRequestParams = (
  modelData: Partial<AdBreakdownSpecs>
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  const columns = modelData.columns;
  const customBreakdowns = modelData.config?.breakdowns?.filter(
    (br) => br && typeof br !== 'string'
  );
  const finalColumns = columns?.map((col) => {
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
  });

  return {
    fields: finalColumns || [],
    config: {
      adsAccountIds: modelData.config?.adsAccountIds,
      filters: modelData.config?.dynamicFilters || modelData.config?.filters || [],
      sort: modelData.config?.sort || [],
      dateRange: modelData.config?.period || null,
      timeRangeType: modelData.config?.timeRangeType,
      pageNumber: modelData.pagination?.pageNumber || 0,
      pageSize: modelData.pagination?.pageSize || 20,
      currentDate,
      convertToCurrency: modelData.config?.convertToCurrency,
      metricPreset: modelData.config?.metricPreset,
      customSince: modelData.config?.customSince,
      customLast: modelData.config?.customLast,
      compareTo: modelData.config?.compareTo
    }
  };
};
