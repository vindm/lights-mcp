import { getAllLimitedVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { objectHash } from '#/packages/ui/src/utils/objectHash';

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
