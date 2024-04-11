import { objectHash } from '#/packages/ui/src/utils/objectHash';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryConfig = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
): number => {
  const data =
    selectedVisualization === ChartType.TABLE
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
          visualization: specs.visualizations[selectedVisualization]
        };

  return data;
};

export const getAdBreakdownResultQueryHash = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
): number => {
  const data = getAdBreakdownResultQueryConfig(specs, selectedVisualization);

  return objectHash(data);
};
