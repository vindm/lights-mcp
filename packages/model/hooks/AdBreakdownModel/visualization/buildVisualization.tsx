import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { appendColumn, createColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { updateVisualizationColumnsByBreakdown } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumnsByBreakdown';
import { initVisualizationConfig } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/initVisualizationConfig';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { AxisDecl } from '#/packages/model/types/Visualization';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { SuperadsMetrics } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

export const buildVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context?: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  const { modelFieldsMap } = context || {};
  const breakdowns = specs.config?.breakdowns;
  const visualizationType = specs.config?.selectedVisualization || ChartType.BAR;

  const visualization =
    specs.visualization ||
    specs.visualizations?.common ||
    specs.visualizations?.[visualizationType];

  const visualizationDeclaration = visualizationsConfig[visualizationType];

  const clearColumns = [
    visualizationType === ChartType.LINE || visualizationType === ChartType.LINE_STACKED
      ? ''
      : 'dateStart',
    'thumbnailUrl',
    'largeThumbnailUrl',
    breakdowns?.includes(Breakdown.ASSET_TYPE) && visualizationType !== ChartType.GALLERY
      ? null
      : Breakdown.ASSET_TYPE,
    ...(breakdowns?.includes(Breakdown.AD_NAME) || breakdowns?.includes(Breakdown.CREATIVE)
      ? []
      : Object.values(SuperadsMetrics))
  ].filter(Boolean);

  let columns = (
    (visualization?.columns ||
      (Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][]).reduce<
        AdBreakdownSpecsColumn[]
      >(
        (acc, [axis, axisDecl]) =>
          (axisDecl.defaultColumns
            ? [
                ...acc,
                ...axisDecl.defaultColumns.map((column) => createModelColumn(column, axis, specs))
              ]
            : acc) as AdBreakdownSpecsColumn[],
        []
      ) ||
      []) as AdBreakdownSpecsColumn[]
  ).filter(
    (column) => !modelFieldsMap || (column && !clearColumns.includes(column.propertyName))
  ) as AdBreakdownSpecsColumn[];

  if (
    specs?.config?.metricPreset &&
    specs?.config?.metricPresetMetrics &&
    specs?.config?.metricPresetMetrics?.length > 0
  ) {
    columns = columns.filter((column) =>
      specs?.config?.metricPresetMetrics?.includes(column.propertyName)
    );
  }

  (Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][]).forEach(
    ([axis, axisDecl]) => {
      axisDecl.requiredColumns
        ?.map((column) => createModelColumn(column, axis, specs))
        .forEach((column) => {
          appendColumn(columns, column);
        });
    }
  );

  if (breakdowns && modelFieldsMap) {
    const customBreakdownColumns = columns.filter((c) => c.customBreakdown);
    const breakdownWithColumns = (breakdowns || []).map((br) => {
      const custom = customBreakdownColumns.find((cbr) => cbr.propertyName === br);

      return custom
        ? { ...custom, expressions: custom.customBreakdown, customBreakdown: null }
        : br;
    });

    columns = updateVisualizationColumnsByBreakdown(
      visualizationType,
      breakdownWithColumns,
      columns,
      modelFieldsMap
    );
  }

  const config = initVisualizationConfig({
    config: visualization?.config,
    columns,
    includeThumbnail: true,
    modelFieldsMap,
    visualizationType
  });

  return {
    columns,
    config
  };
};

const createModelColumn = (
  column: string | Partial<AdBreakdownSpecsColumn>,
  axis: AxisAssignment,
  specs: Partial<AdBreakdownSpecs>
) => {
  return column === 'dateStart'
    ? createColumn(
        {
          propertyName: column,
          timeBucket: getTimeBucketByRangeType(specs.config?.period, specs.config?.timeRangeType)
        },
        axis
      )
    : createColumn(column, axis);
};
