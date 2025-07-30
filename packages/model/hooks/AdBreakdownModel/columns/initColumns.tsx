import {
  CustomBreakdown,
  CustomDimension
} from '#/packages/custom-dimension/types/CustomDimension';
import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import {
  getVisualizationColumns,
  shouldIncludeThumbnail
} from '#/packages/model/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createBaseColumn
} from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { tablesConfig, visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { ModelFieldType, SuperadsMetrics } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

const clearColumns = ['thumbnailUrl', 'largeThumbnailUrl'];

export const initColumns = (
  specs: Partial<AdBreakdownSpecs>,
  context?: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  const { modelFieldsMap } = context || {};
  const breakdowns = specs.config?.breakdowns;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl =
    tablesConfig[(selectedVisualization || ChartType.TABLE) as keyof typeof tablesConfig] ||
    tablesConfig[ChartType.TABLE];

  let columns: AdBreakdownSpecsColumn[] = [];

  if (
    specs.config?.metricPreset &&
    specs.config?.metricPresetMetrics &&
    specs.config?.metricPresetMetrics?.length > 0
  ) {
    specs.columns = specs.config?.metricPresetMetrics?.map((metric) =>
      createBaseColumn(metric)
    ) as AdBreakdownSpecsColumn[];
  }

  columns = (specs.columns || decl.defaultColumns)
    .map((field) => createBaseColumn(field || ''))
    .filter((column) => {
      return (
        column &&
        (column.customBreakdown ||
          !modelFieldsMap ||
          modelFieldsMap.has(column.propertyName) ||
          (decl.requiredColumns as string[])?.includes(column.propertyName))
      );
    }) as AdBreakdownSpecsColumn[];

  const customBreakdownColumns = (specs.columns || decl.defaultColumns).filter(
    (c) => (c as AdBreakdownSpecsColumn).customBreakdown
  );

  columns = updateSpecsColumnsByBreakdown(
    (breakdowns || []).map((br) => {
      const custom = customBreakdownColumns.find(
        (cbr) => (cbr as AdBreakdownSpecsColumn).propertyName === br
      );

      return custom
        ? {
            ...custom,
            expressions: (custom as AdBreakdownSpecsColumn).customBreakdown,
            customBreakdown: null
          }
        : br;
    }),
    columns,
    modelFieldsMap
  );

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
    .forEach((column) => appendColumn(columns, column));

  if (selectedVisualization && visualizationsConfig[selectedVisualization]) {
    const visualizationColumns = getVisualizationColumns(specs as AdBreakdownSpecs);

    visualizationColumns
      ?.filter((column) => column.axisAssignment === AxisAssignment.Y)
      ?.forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }

  columns = columns.filter((column) => {
    if (
      !(breakdowns?.includes(Breakdown.AD_NAME) || breakdowns?.includes(Breakdown.CREATIVE)) &&
      Object.values(SuperadsMetrics).includes(column.propertyName as SuperadsMetrics)
    ) {
      return false;
    }
    return true;
  });

  // todo: remove this
  columns = columns.sort((a, b) => {
    const aIndex = specs.columns?.findIndex((c) => c.propertyName === a.propertyName) || 0;
    const bIndex = specs.columns?.findIndex((c) => c.propertyName === b.propertyName) || 0;
    return aIndex - bIndex;
  });

  specs.columns = columns;
};

export const updateSpecsColumnsByBreakdown = (
  breakdown: (Breakdown | CustomBreakdown | CustomDimension)[],
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap,
  withThumbnail = true
) => {
  if (!modelFieldsMap) {
    return columns;
  }

  const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);
  const customBreakdownColumns = columns.filter((c) => c.customBreakdown);

  columns = columns.filter(
    (column) =>
      !breakdowns
        .map((br) => (typeof br === 'string' ? br : br.propertyName) as Breakdown)
        .includes(column.propertyName as Breakdown) &&
      !clearColumns.includes(column.propertyName) &&
      !customBreakdownColumns.some((c) => c.propertyName === column.propertyName)
  );

  columns = columns.filter((column) => {
    const field = modelFieldsMap?.get(column.propertyName);

    if (
      [ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
        field?.fieldType as ModelFieldType
      )
    ) {
      return false;
    }

    if (
      !(breakdowns?.includes(Breakdown.AD_NAME) || breakdowns?.includes(Breakdown.CREATIVE)) &&
      Object.values(SuperadsMetrics).includes(column.propertyName as SuperadsMetrics)
    ) {
      return false;
    }
    return true;
  });

  if (breakdowns.length) {
    breakdowns.forEach((breakdown) => {
      const customCol =
        typeof breakdown !== 'string' &&
        customBreakdownColumns.find((c) => c.propertyName === breakdown.propertyName);

      if (customCol) {
        // update existing custom breakdown
        if (columns.indexOf(customCol) > -1) {
          columns[columns.indexOf(customCol)] = breakdown.id
            ? createBaseColumn(breakdown.propertyName)
            : {
                ...customCol,
                customBreakdown: modelFieldsMap?.has(breakdown.propertyName)
                  ? null
                  : breakdown.expressions || [],
                name: breakdown.name
              };
        } else {
          columns.push(
            createBaseColumn(
              modelFieldsMap?.has(breakdown.propertyName)
                ? breakdown.propertyName
                : {
                    ...customCol,
                    customBreakdown: breakdown.expressions,
                    name: breakdown.name
                  }
            ) as AdBreakdownSpecsColumn
          );
        }
      } else if (typeof breakdown !== 'string' && breakdown?.expressions) {
        // create new custom breakdown
        appendColumn(
          columns,
          createBaseColumn(
            breakdown.id
              ? // create new custom breakdown
                breakdown.propertyName
              : {
                  name: breakdown.name,
                  propertyName: breakdown.propertyName,
                  customBreakdown: breakdown.expressions
                }
          )
        );
      } else {
        appendColumn(columns, createBaseColumn(breakdown));
      }
    });

    if (withThumbnail && shouldIncludeThumbnail(breakdowns, modelFieldsMap)) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }
  }

  return columns;
};
