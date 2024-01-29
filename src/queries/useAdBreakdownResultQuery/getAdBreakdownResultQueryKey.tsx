import { objectHash } from '#/packages/ui/src/utils/objectHash';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownStats } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryHash = (
  specs: AdBreakdownStats,
  selectedVisualization: ChartType = specs.config.selectedVisualization
) => {
  return objectHash({
    config: specs.config,
    visualization:
      selectedVisualization === ChartType.TABLE
        ? specs.columns
        : specs.visualizations[selectedVisualization]
  });
};

export function getAdBreakdownResultQueryKey(
  contentItemId: ContentItem['id'],
  specs: AdBreakdownStats,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number
) {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return ['getQueryResult', contentItemId, selectedVisualization, hash];
}
