import { modelDefaultSort } from '#/packages/model/hooks/AdBreakdownModel/utils/modelDefaultSort';
import type { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { defaultSegments } from '#/packages/report/categorization/const';

export const shouldIncludeThumbnail = (breakdowns: Breakdown[], modelFieldsMap?: ModelFieldsMap) =>
  breakdowns?.some((breakdown) => modelFieldsMap?.get(breakdown)?.includeThumbnail || false);

export const clearSort = (
  config: AdBreakdownSpecs['config'],
  safe = false
): AdBreakdownSpecs['config']['sort'] => {
  if (safe) {
    if (
      !config.sort ||
      config.sort.every((sort) => !config.breakdowns.includes(sort.propertyName))
    ) {
      return config.sort;
    }
  }

  const nextSort = config.sort?.filter((sort) => !config.breakdowns.includes(sort.propertyName));

  return nextSort?.length ? nextSort : modelDefaultSort;
};
export const resetModelSort = (modelData: AdBreakdownSpecs) => {
  return {
    ...modelData,
    config: {
      ...modelData.config,
      sort: clearSort(modelData.config)
    }
  };
};
export const resetModelSelectedRows = (modelData: AdBreakdownSpecs) => {
  return {
    ...modelData,
    config: {
      ...modelData.config,
      selectedRows: undefined
    }
  };
};
export const resetModelFilters = (modelData: AdBreakdownSpecs, modelFieldsMap?: ModelFieldsMap) => {
  const previousFilters = modelData.config.filters;
  const newFilters = previousFilters.filter((filter) => {
    return filter.conditions.every((condition) => {
      return modelFieldsMap?.has(condition.propertyName);
    });
  });

  return {
    ...modelData,
    config: {
      ...modelData.config,
      filters: newFilters
    }
  };
};

export const resetModelSegments = (modelData: AdBreakdownSpecs) => {
  return {
    ...modelData,
    segments: defaultSegments({})
  };
};

export const resetPagination = (
  pagination: AdBreakdownSpecs['pagination']
): AdBreakdownSpecs['pagination'] => ({
  pageNumber: undefined,
  pageSize: pagination?.pageSize || 20
});

export const resetModelPagination = (
  modelData: AdBreakdownSpecs,
  pagination?: AdBreakdownSpecs['pagination']
): AdBreakdownSpecs => ({
  ...modelData,
  pagination: resetPagination(pagination || modelData.pagination)
});

export const resetModelGalleryThumbnails = (
  modelData: AdBreakdownSpecs,
  modelFieldsMap?: ModelFieldsMap,
  breakdown?: Breakdown | Breakdown[]
) => {
  return {
    ...modelData,
    visualization: {
      ...modelData.visualization,
      config: {
        ...modelData.visualization?.config,
        X: [
          {
            ...modelData.visualization?.config?.X?.[0],
            galleryThumbnails:
              breakdown && Array.isArray(breakdown)
                ? shouldIncludeThumbnail(breakdown, modelFieldsMap)
                : undefined
          }
        ]
      }
    }
  };
};

export const getTableColumns = (modelData: Partial<AdBreakdownSpecs>) => {
  return modelData.columns;
};

export const getVisualizationColumns = (modelData: Partial<AdBreakdownSpecs>) => {
  return modelData.visualization?.columns;
};
