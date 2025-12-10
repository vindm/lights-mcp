import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import {
  CustomBreakdown,
  CustomDimension
} from '#/packages/custom-dimension/types/CustomDimension';
import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { getVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/utils';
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
import { isDimension } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { CATEGORIZATION_CONFIG } from '#/packages/report/categorization/const';

const clearColumns = ['thumbnailUrl', 'largeThumbnailUrl', 'assetType'];

const modelShouldIncludeAssetType = (
  breakdowns?: (Breakdown | CustomDimension | CustomBreakdown)[]
) =>
  [Breakdown.CREATIVE, Breakdown.AD_NAME, Breakdown.CREATIVE_NAME, Breakdown.AD_ID].some((b) =>
    breakdowns?.includes(b)
  );

export const initColumns = (
  specs: Partial<AdBreakdownSpecs>,
  context?: Pick<InitModelContext, 'modelFieldsMap' | 'reportType' | 'defaultPreset'>
) => {
  const { modelFieldsMap } = context || {};
  const breakdowns = specs.config?.breakdowns;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl =
    context?.reportType === ContentItemType.CATEGORIZATION_REPORT
      ? CATEGORIZATION_CONFIG
      : tablesConfig[(selectedVisualization || ChartType.TABLE) as keyof typeof tablesConfig] ||
        tablesConfig[ChartType.TABLE];

  let columns: AdBreakdownSpecsColumn[] = [];

  // TODO: Find a way how to detect a report with intentionally set no metric preset from draft mode

  if (
    context?.defaultPreset &&
    specs.config &&
    !specs.config?.metricPreset &&
    !specs.config?.metricPresetMetrics?.length
  ) {
    specs.config.metricPreset = context.defaultPreset.id;
    specs.config.metricPresetMetrics = context.defaultPreset.metrics;
  }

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

  // todo: remove this
  columns = columns.sort((a, b) => {
    const aIndex = specs.columns?.findIndex((c) => c.propertyName === a.propertyName) || 0;
    const bIndex = specs.columns?.findIndex((c) => c.propertyName === b.propertyName) || 0;
    return aIndex - bIndex;
  });

  columns = columns.filter((column) => {
    if (modelShouldIncludeAssetType(breakdowns) && column.propertyName === 'assetType') {
      return true;
    }

    const field = modelFieldsMap?.get(column.propertyName);
    const fieldIsDimension = isDimension(field);
    const isBreakdown = breakdowns?.includes(column.propertyName as Breakdown);

    if (fieldIsDimension) {
      return isBreakdown;
    }

    return true;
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

    if (withThumbnail) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }

    if (modelShouldIncludeAssetType(breakdowns)) {
      appendColumn(columns, createBaseColumn('assetType'));
    }
  }

  return columns;
};
