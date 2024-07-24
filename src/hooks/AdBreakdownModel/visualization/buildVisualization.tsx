import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import {
  appendColumn,
  createColumn,
  sortColumnsByColumns
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import {
  getVisualizationAxisColumns,
  updateSpecsVisualizationColumnsByBreakdown
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { initVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import {
  AxisDecl,
  visualizationConfigs
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

export const buildVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  console.time('buildVisualization');
  const { modelFieldsMap } = context;
  const breakdown = specs.config?.breakdown;
  const visualizationType = specs.config?.selectedVisualization || ChartType.BAR;

  const visualization =
    specs.visualization ||
    specs.visualizations?.common ||
    specs.visualizations?.[visualizationType];

  const visualizationDeclaration = visualizationConfigs[visualizationType];

  const clearColumns = [
    visualizationType === ChartType.LINE || visualizationType === ChartType.LINE_STACKED
      ? ''
      : 'dateStart',
    'thumbnailUrl',
    'largeThumbnailUrl',
    breakdown === 'assetType' && visualizationType !== ChartType.GALLERY ? null : 'assetType'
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
    (column) => column && !clearColumns.includes(column.propertyName)
  ) as AdBreakdownSpecsColumn[];

  (Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][]).forEach(
    ([axis, axisDecl]) => {
      axisDecl.requiredColumns
        ?.map((column) => createModelColumn(column, axis, specs))
        .forEach((column) => {
          appendColumn(columns, column);
        });
    }
  );

  if (breakdown) {
    columns = updateSpecsVisualizationColumnsByBreakdown(
      visualizationType,
      breakdown,
      columns,
      modelFieldsMap
    );
  }

  const settingsColumns = (
    Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][]
  )
    .reduce<AdBreakdownSpecsColumn[]>(
      (acc, [axis]) => [...acc, ...getVisualizationAxisColumns(columns, axis)],
      []
    )
    .filter((column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName)));

  const sortedColumns = sortColumnsByColumns(settingsColumns, specs.columns || []);

  console.log({
    columns,
    settingsColumns,
    sortedColumns
  });

  columns = sortedColumns;

  const config = initVisualizationConfig({
    config: visualization?.config,
    columns,
    breakdown,
    includeThumbnail: true,
    modelFieldsMap,
    visualizationType
  });

  console.timeEnd('buildVisualization');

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
