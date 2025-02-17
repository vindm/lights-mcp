import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldType } from '#/packages/model-field/types/ModelField';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { shouldIncludeThumbnail } from '#/src/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const updateVisualizationColumnsByBreakdown = (
  visualizationType: ChartType,
  breakdown: Breakdown | Breakdown[],
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
  const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);

  columns = columns.filter((column) => {
    const field = modelFieldsMap?.get(column.propertyName);

    return (
      column.propertyName === 'dateStart' ||
      column.propertyName === 'countAdId' ||
      !modelFieldsMap ||
      (field &&
        ![ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
          field.fieldType as ModelFieldType
        ))
    );
  });

  visualizationsConfig[visualizationType] &&
    breakdowns.forEach((breakdown) =>
      appendColumn(
        columns,
        createColumn(breakdown, visualizationsConfig[visualizationType]?.breakdownAxis)
      )
    );

  if (
    shouldIncludeThumbnail(breakdowns, modelFieldsMap) &&
    breakdowns.every(
      (breakdown) =>
        ![Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(
          breakdown
        )
    )
  ) {
    appendColumn(columns, createSeriesAxisColumn('thumbnailUrl'));

    if (visualizationType === ChartType.GALLERY) {
      ['largeThumbnailUrl', 'assetType'].filter(Boolean).forEach((field) => {
        appendColumn(columns, createSeriesAxisColumn(field));
      });
    }
  } else if (visualizationType === ChartType.GALLERY && breakdowns.includes('assetType')) {
    appendColumn(columns, createSeriesAxisColumn('assetType'));
  }

  return columns;
};
