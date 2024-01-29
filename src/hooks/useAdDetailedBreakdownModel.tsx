import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { useAdBreakdownModel } from './AdBreakdownModel/useAdBreakdownModel';
import { AdBreakdownModel, AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { create as baseCreate } from '#/src/hooks/AdBreakdownModel/create';
import { buildModelSpecs as baseInit } from '#/src/hooks/AdBreakdownModel/buildModelSpecs';

function create(modelData: AdBreakdownModelValue, setValue: (v: AdBreakdownModelValue) => void) {
  return baseCreate(modelData, setValue);
}

function init(value: Partial<AdBreakdownModelValue>): AdBreakdownModelValue {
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
