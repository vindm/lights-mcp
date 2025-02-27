import { format } from 'date-fns';
import { getTableColumns } from '#/src/hooks/AdBreakdownModel/utils';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const compileColumnsRequestParams = (
  modelData: Partial<AdBreakdownSpecs>
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  const columns = getTableColumns(modelData);

  return {
    fields: columns || [],
    config: {
      adsAccountIds: modelData.config?.adsAccountIds,
      filters: modelData.config?.dynamicFilters || [],
      sort: modelData.config?.sort || [],
      dateRange: modelData.config?.period || null,
      timeRangeType: modelData.config?.timeRangeType,
      pageNumber: modelData.pagination?.pageNumber || 0,
      pageSize: modelData.pagination?.pageSize || 20,
      currentDate,
      convertToCurrency: modelData.config?.convertToCurrency,
      customSince: modelData.config?.customSince,
      customLast: modelData.config?.customLast,
      compareTo: modelData.config?.compareTo
    }
  };
};
