import { objectHash } from '#/packages/ui/src/utils/objectHash';
import { getLimitedVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryHash = (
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
          visualization: getLimitedVisualizationColumns(specs, selectedVisualization)
        };

  return objectHash(data);
};
