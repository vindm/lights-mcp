import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { shouldIncludeThumbnail } from '#/src/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { ModelFieldType } from '#/src/types/ModelField';

export const updateVisualizationColumnsByBreakdown = (
  visualizationType: ChartType,
  breakdown: Breakdown,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
  console.time('updateSpecsVisualizationColumnsByBreakdown');
  columns = columns.filter((column) => {
    return (
      column.propertyName === 'dateStart' ||
      column.propertyName === 'countAdId' ||
      !modelFieldsMap ||
      ![ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
        modelFieldsMap.get(column.propertyName)?.fieldType as ModelFieldType
      )
    );
  });

  visualizationsConfig[visualizationType] &&
    appendColumn(
      columns,
      createColumn(breakdown, visualizationsConfig[visualizationType]?.breakdownAxis)
    );

  if (shouldIncludeThumbnail(breakdown, modelFieldsMap)) {
    appendColumn(columns, createSeriesAxisColumn('thumbnailUrl'));

    if (visualizationType === ChartType.GALLERY) {
      ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
        appendColumn(columns, createSeriesAxisColumn(field));
      });
    }
  } else if (visualizationType === ChartType.GALLERY && breakdown === 'assetType') {
    appendColumn(columns, createSeriesAxisColumn('assetType'));
  }
  console.timeEnd('updateSpecsVisualizationColumnsByBreakdown');

  return columns;
};
