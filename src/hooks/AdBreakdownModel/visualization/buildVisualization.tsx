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
  visualizationConfigs
} from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelFieldType } from '#/src/types/ModelField';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';

export const buildVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context: Pick<InitModelContext, 'modelFieldsMap'>
) => {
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
    columns = columns.filter((column) => {
      return (
        column.propertyName === 'dateStart' ||
        column.propertyName === 'countAdId' ||
        !modelFieldsMap ||
        ![ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
          modelFieldsMap?.get(column.propertyName)?.fieldType
        )
      );
    });

    visualizationDeclaration &&
      appendColumn(columns, createColumn(breakdown, visualizationDeclaration?.breakdownAxis));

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
  }

  columns = (Object.entries(visualizationDeclaration?.axes || {}) as [AxisAssignment, AxisDecl][])
    .reduce<AdBreakdownSpecsColumn[]>(
      (acc, [axis]) => [...acc, ...getVisualizationAxisColumns(columns, axis)],
      []
    )
    .filter((column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName)))
    .sort((a, b) =>
      specs.columns?.findIndex((c) => c.propertyName === a.propertyName) -
        specs.columns?.findIndex((c) => c.propertyName === b.propertyName) >
      0
        ? 1
        : -1
    );

  const config = initVisualizationConfig({
    config: visualization?.config,
    columns,
    breakdown,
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
