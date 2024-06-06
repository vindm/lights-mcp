import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { modelDefaultSort } from '#/src/hooks/AdBreakdownModel/utils/modelDefaultSort';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const getSpecsHash = (specs: Partial<AdBreakdownSpecs>) =>
  objectHash({
    config: specs.config,
    columns: specs.columns,
    visualization: specs.visualization
    // visualizations: specs.visualizations
  });

export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );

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

export const getVisualizationConfig = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
) => {
  return modelData.visualization;
};

export const getTableColumns = (modelData: AdBreakdownSpecs) => {
  return modelData.columns;
};

export const getVisualizationColumns = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
) => {
  return getVisualizationConfig(modelData, selectedChart)?.columns;
};
