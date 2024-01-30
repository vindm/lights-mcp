import { objectHash } from '#/packages/ui/src/utils/objectHash';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryHash = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
) => {
  const data =
    selectedVisualization === ChartType.TABLE
      ? {
          config: {
            ...specs.config,
            selectedVisualization: null,
            selectedRows: null
          },
          visualization: specs.columns
        }
      : {
          config: {
            ...specs.config,
            selectedVisualization: null
          },
          visualization: specs.visualizations[selectedVisualization]
        };

  return objectHash(data);
};

export function getAdBreakdownResultQueryKey(
  contentItemId: ContentItem['id'],
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number
) {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return ['getQueryResult', contentItemId, selectedVisualization, hash];
}
