import { BREAKDOWN_FIELDS } from '#/src/components/filters/AdBreakdownFilter/constants';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { shouldIncludeThumbnail } from '#/src/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createColumn,
  createSeriesAxisColumn
} from '#/src/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { initVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import {
  AxisDecl,
  visualizationDeclarations
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

export const buildVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  const { modelFieldsMap } = context;
  const breakdown = specs.config?.breakdown;
  const visualizationType = specs.config?.selectedVisualization || ChartType.BAR;

  const visualization = specs.visualization || specs.visualizations?.[visualizationType];
  const visualizationDeclaration = visualizationDeclarations[visualizationType];

  const clearColumns = [
    'dateStart',
    'thumbnailUrl',
    'largeThumbnailUrl',
    breakdown === 'assetType' && visualizationType !== ChartType.GALLERY ? null : 'assetType'
  ];

  let columns = (
    visualization?.columns ||
    (Object.entries(visualizationDeclaration?.axes) as [AxisAssignment, AxisDecl][]).reduce<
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
    []
  ).filter((column) => column && !clearColumns.includes(column.propertyName));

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
    columns = columns.filter(
      (column) => !BREAKDOWN_FIELDS.includes(column.propertyName as Breakdown)
    );

    visualizationDeclaration &&
      appendColumn(columns, createColumn(breakdown, visualizationDeclaration?.breakdownAxis));

    if (shouldIncludeThumbnail(breakdown)) {
      appendColumn(columns, createSeriesAxisColumn('thumbnailUrl'));

      if (visualizationType === ChartType.GALLERY) {
        ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
          appendColumn(columns, createSeriesAxisColumn(field));
        });
      }
    } else if (visualizationType === ChartType.GALLERY && breakdown === 'assetType') {
      appendColumn(columns, createSeriesAxisColumn('assetType'));
    }
  }

  const config = initVisualizationConfig({
    config: visualization?.config,
    columns,
    breakdown,
    includeThumbnail: true,
    modelFieldsMap,
    visualizationType
  });

  columns = (
    Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][]
  ).reduce<AdBreakdownSpecsColumn[]>(
    (acc, [axis, axisDecl]) => [
      ...acc,
      ...getVisualizationAxisColumns(columns, axis).filter(
        (column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName))
      )
      // .slice(0, axisDecl.limit ?? Infinity)
    ],
    []
  );

  return {
    columns,
    config
  };
};

const createModelColumn = (
  column: string | Partial<AdBreakdownSpecsColumn>,
  axis: AxisAssignment,
  specs: Partial<AdBreakdownSpecs>,
  context?: InitModelContext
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
