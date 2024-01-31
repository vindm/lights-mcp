import { objectHash } from '#/packages/ui/src/utils/objectHash';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryHash = (
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization
): number => {
  const data =
    selectedVisualization === ChartType.TABLE
      ? {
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

  return objectHash(data);
};

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number
): [string, ContentItem['id'], ChartType, number] => {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return ['getQueryResult', contentItemId, selectedVisualization, hash];
};
