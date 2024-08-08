import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { getAllLimitedVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryHash = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
): number => {
  return objectHash(getAdBreakdownResultQueryConfig(specs, selectedVisualization));
};

export const getAdBreakdownResultQueryConfig = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
) => {
  return selectedVisualization === ChartType.TABLE
    ? {
        pagination: specs.pagination,
        config: {
          ...specs.config,
          selectedVisualization: undefined,
          selectedRows: undefined
        },
        visualization: specs.columns
      }
    : {
        config: {
          ...specs.config,
          selectedVisualization: undefined
        },
        visualization: getAllLimitedVisualizationColumns(specs, selectedVisualization)
      };
};
