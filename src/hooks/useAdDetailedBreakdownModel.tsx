import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { useAdBreakdownModel } from './AdBreakdownModel/useAdBreakdownModel';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { createModel as baseCreate } from '#/src/hooks/AdBreakdownModel/createModel';
import { buildModelSpecs as baseInit } from '#/src/hooks/AdBreakdownModel/buildModelSpecs';

function create(modelData: AdBreakdownSpecs, setValue: (v: AdBreakdownSpecs) => void) {
  return baseCreate(modelData, setValue);
}

function init(value: Partial<AdBreakdownSpecs>): AdBreakdownSpecs {
  const initValue = value || {};

  const galleryVizMeasurements = initValue.vizMeasurements?.GALLERY?.slice(
    0,
    GALLERY_METRICS_LIMIT
  );
  const tableVizMeasurements = initValue.vizMeasurements?.TABLE;

  return {
    ...baseInit({
      ...initValue,
      visualizedItems: undefined,
      vizMeasurements: {
        ...initValue.vizMeasurements,
        TABLE: tableVizMeasurements?.length
          ? tableVizMeasurements
          : ['spend', 'socialSpend', 'clicks', 'views', 'reach'],
        GALLERY: galleryVizMeasurements?.length
          ? galleryVizMeasurements
          : ['spend', 'socialSpend', 'clicks', 'views', 'reach']
      }
    })
  };
}

export function useAdDetailedBreakdownModel(modelData: any, update: any): AdBreakdownModel {
  return useAdBreakdownModel(modelData, update, init, create);
}
