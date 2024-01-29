import { objectHash } from '#/packages/ui/src/utils/objectHash';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownStats } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export function getAdBreakdownResultQueryKey(
  contentItemId: ContentItem['id'],
  specs: AdBreakdownStats,
  selectedVisualization: ChartType = specs.config.selectedVisualization
) {
  return [
    'getQueryResult',
    contentItemId,
    selectedVisualization,
    objectHash({
      config: specs.config,
      visualization:
        selectedVisualization === ChartType.TABLE
          ? specs.columns
          : specs.visualizations[selectedVisualization]
    })
  ];
}
