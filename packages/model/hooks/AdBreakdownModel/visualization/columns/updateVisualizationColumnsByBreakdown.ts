import {
  CustomBreakdown,
  CustomDimension
} from '#/packages/custom-dimension/types/CustomDimension';
import { shouldIncludeThumbnail } from '#/packages/model/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createColumn,
  createSeriesAxisColumn
} from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldType, SuperadsMetrics } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const updateVisualizationColumnsByBreakdown = (
  visualizationType: ChartType,
  breakdown: Breakdown | (Breakdown | CustomDimension | CustomBreakdown)[],
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
  const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);
  const customBreakdownColumns = columns.filter((c) => c.customBreakdown);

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

  columns = columns.filter((column) => {
    if (
      !(breakdowns?.includes(Breakdown.AD_NAME) || breakdowns?.includes(Breakdown.CREATIVE)) &&
      Object.values(SuperadsMetrics).includes(column.propertyName as SuperadsMetrics)
    ) {
      return false;
    }
    return true;
  });

  visualizationsConfig[visualizationType] &&
    breakdowns.forEach((breakdown) => {
      const customCol = customBreakdownColumns.find(
        (c) =>
          c.propertyName === (typeof breakdown !== 'string' ? breakdown.propertyName : breakdown)
      );

      if (typeof breakdown !== 'string' && customCol) {
        // update existing custom breakdown
        if (columns.indexOf(customCol) > -1) {
          columns[columns.indexOf(customCol)] = {
            ...columns[columns.indexOf(customCol)],
            name: breakdown.name,
            customBreakdown:
              breakdown.id || modelFieldsMap?.has(breakdown.propertyName)
                ? null
                : breakdown.expressions || [],
            axisAssignment: visualizationsConfig[visualizationType]?.breakdownAxis
          };
        } else {
          columns.push(
            createColumn(
              breakdown.id || modelFieldsMap?.has(breakdown.propertyName)
                ? (breakdown.propertyName as Breakdown)
                : {
                    ...customCol,
                    name: breakdown.name,
                    customBreakdown: breakdown.expressions
                  },
              visualizationsConfig[visualizationType]?.breakdownAxis
            ) as AdBreakdownSpecsColumn
          );
        }
      } else if (typeof breakdown !== 'string' && breakdown?.expressions) {
        // create new custom breakdown
        appendColumn(
          columns,
          createColumn(
            breakdown.id
              ? breakdown.propertyName
              : {
                  name: breakdown.name,
                  propertyName: breakdown.propertyName,
                  customBreakdown: breakdown.expressions
                },
            visualizationsConfig[visualizationType]?.breakdownAxis
          )
        );
      } else {
        appendColumn(
          columns,
          createColumn(breakdown, visualizationsConfig[visualizationType]?.breakdownAxis)
        );
      }
    });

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
