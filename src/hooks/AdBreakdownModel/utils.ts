import { format } from 'date-fns';
import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { modelDefaultSort } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { ModelFieldsMap } from '#/src/hooks/AdBreakdownModel/useModel';
import {
  appendColumn,
  createBaseColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  DynamicAdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const getSpecsHash = (specs: Partial<AdBreakdownSpecs>) =>
  objectHash({
    config: specs.config,
    columns: specs.columns,
    visualizations: specs.visualizations
  });

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

export const compileVisualizationColumns = (
  columns: AdBreakdownSpecsColumn[],
  viz: ChartType,
  breakdown?: Breakdown,
  modelFieldsMap?: ModelFieldsMap
) => {
  const nextColumns = columns.filter(
    (col) =>
      ![
        'thumbnailUrl',
        'largeThumbnailUrl',
        breakdown === 'assetType' && viz !== ChartType.GALLERY ? null : 'assetType'
      ]
        .filter(Boolean)
        .includes(col.propertyName)
  );

  if (breakdown && shouldIncludeThumbnail(breakdown)) {
    ['thumbnailUrl'].forEach((field) => {
      appendColumn(
        nextColumns,
        viz === ChartType.TABLE ? createBaseColumn(field) : createSeriesAxisColumn(field)
      );
    });

    if (viz === ChartType.GALLERY) {
      ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
        appendColumn(nextColumns, createSeriesAxisColumn(field));
      });
    }
  } else if (viz === ChartType.GALLERY && breakdown === 'assetType') {
    ['assetType'].filter(Boolean).forEach((field) => {
      appendColumn(nextColumns, createSeriesAxisColumn(field));
    });
  }

  if (modelFieldsMap) {
    return nextColumns.filter((column) => {
      return modelFieldsMap.has(column.propertyName);
    });
  }

  return nextColumns;
};

export const compileDynamicTableResultRequestBody = (
  modelData: AdBreakdownSpecs
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  return {
    fields: modelData.columns,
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

export const compileDynamicVizResultRequestBody = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  const currentDate = format(Date.now(), 'yyyy-MM-dd');

  return {
    fields: modelData.visualizations[selectedChart].columns,
    config: {
      adsAccountId: modelData.config.adsAccountId,
      filters: [
        ...(modelData.config.dynamicFilters || []),
        modelData.config.selectedRows?.filter(Boolean).length
          ? {
              operator: 'AND',
              conditions: [
                {
                  propertyName: modelData.config.breakdown,
                  operator: 'IN',
                  value:
                    modelData.config.selectedRows.length > 0
                      ? modelData.config.selectedRows
                      : ['none']
                }
              ]
            }
          : null
      ].filter(Boolean),
      sort: modelData.config.sort,
      dateRange: modelData.config.period,
      timeRangeType: modelData.config.timeRangeType,
      currentDate
    }
  };
};

export const compileDynamicResultRequestBody = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  return selectedChart === ChartType.TABLE
    ? compileDynamicTableResultRequestBody(modelData)
    : compileDynamicVizResultRequestBody(modelData, selectedChart);
};

export const clearSort = (
  config: AdBreakdownSpecs['config'],
  safe = false
): AdBreakdownSpecs['config']['sort'] => {
  if (safe) {
    if (!config.sort || config.sort.every((sort) => sort.propertyName !== config.breakdown)) {
      return config.sort;
    }
  }

  const nextSort = config.sort.filter((sort) => sort.propertyName !== config.breakdown);

  return nextSort.length ? nextSort : modelDefaultSort;
};
export const resetPagination = (
  pagination: AdBreakdownSpecs['pagination']
): AdBreakdownSpecs['pagination'] => ({
  pageNumber: undefined,
  pageSize: pagination.pageSize | 20
});
