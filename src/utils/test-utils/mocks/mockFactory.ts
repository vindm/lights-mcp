import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { mockAdBreakdownModelWithoutSetters, mockAdBreakdownSetters } from './mockAdBreakdownModel';
import { mockAdBreakdownSpecs, mockInitiatedAdBreakdownSpecs } from './mockAdBreakdownSpecs';
import { mockContentItem } from './mockContentItemQueryRes';
import { mockUseBarGroupsData } from './mockUseBarGroupsData';
import { mockUseTableData } from './mockUseTableData';
import { mockVisualizationData } from './mockVisualizationData';

class MockFactory {
  adBreakdownModel(withSetters = false): Partial<AdBreakdownModel> {
    if (withSetters) {
      return {
        ...mockAdBreakdownModelWithoutSetters,
        ...mockAdBreakdownSetters
      };
    }

    return mockAdBreakdownModelWithoutSetters;
  }

  contentItem(): ContentItem {
    return mockContentItem;
  }
  adBreakdownSpecs(props?: { initiated: boolean }): AdBreakdownSpecs {
    const { initiated = false } = props || {};

    if (initiated) {
      return mockInitiatedAdBreakdownSpecs;
    }

    return mockAdBreakdownSpecs;
  }
  visualizationData(): any {
    return mockVisualizationData;
  }
  useBarGroupsData(): any {
    return mockUseBarGroupsData;
  }
  useTableData(): any {
    return mockUseTableData;
  }
}

export const mock = new MockFactory();
