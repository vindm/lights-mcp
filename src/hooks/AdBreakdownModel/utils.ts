import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { modelDefaultSort } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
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
  breakdown?: Breakdown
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

  return nextColumns;
};

export const compileDynamicResultRequestBody = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  return {
    fields:
      selectedChart === ChartType.TABLE
        ? modelData.columns
        : modelData.visualizations[selectedChart].columns,
    config: {
      adsAccountId: modelData.config.adsAccountId,
      pageNumber: 0,
      // pageSize: 20,
      filters: [
        ...(modelData.config.dynamicFilters || []),
        selectedChart === ChartType.TABLE
          ? null
          : {
              operator: 'AND',
              conditions: {
                propertyName: modelData.config.breakdown,
                operator: 'IN',
                value: modelData.config.selectedRows
              }
            }
      ]
        .filter(Boolean)
        // .map((filter) => filter?.conditions)
        // .flat()
        .filter(Boolean),
      sort: modelData.config.sort,
      dateRange: modelData.config.period,
      timeRangeType: modelData.config.timeRangeType
      // breakdown: modelData.config.breakdown,
      // selectedRows: selectedChart === ChartType.TABLE ? null : modelData.config.selectedRows,
      // filterConditions:
      //   modelData.config.dynamicFilters?.map((filter) => filter.conditions).flat() || [],
    }
  };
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
