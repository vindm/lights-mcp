import { format } from 'date-fns';
import { compileRequestFields } from '#/src/hooks/AdBreakdownModel/utils/compileRequestFields';
import { getTableColumns } from '#/src/hooks/AdBreakdownModel/utils/index';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const compileTableRequestParams = (modelData: AdBreakdownSpecs): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  const columns = getTableColumns(modelData);
  const fields = compileRequestFields(columns, ChartType.TABLE, modelData.config?.breakdown);

  return {
    fields,
    config: {
      adsAccountId: modelData.config.adsAccountId,
      filters: modelData.config.dynamicFilters || [],
      sort: modelData.config.sort,
      dateRange: modelData.config.period,
      timeRangeType: modelData.config.timeRangeType,
      pageNumber: modelData.pagination.pageNumber || 0,
      pageSize: modelData.pagination.pageSize || 20,
      currentDate
    }
  };
};
