import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ContentItem } from '#/src/types/ContentItem';
import { mockAdBreakdownModelWithoutSetters, mockAdBreakdownSetters } from './mockAdBreakdownModel';
import { mockAdBreakdownSpecs, mockInitiatedAdBreakdownSpecs } from './mockAdBreakdownSpecs';
import { mockContentItem } from './mockContentItemQueryRes';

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
}

export const mock = new MockFactory();
