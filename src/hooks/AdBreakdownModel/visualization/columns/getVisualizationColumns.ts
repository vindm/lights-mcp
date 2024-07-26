import { limitVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/limitVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const getVisualizationColumns = (
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment
) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};

export const getLimitedVisualizationColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const axisColumns = getVisualizationColumns(specs.visualization.columns, axis);

  const limitedAxisColumns = limitVisualizationColumns<AdBreakdownSpecsColumn>(
    axisColumns,
    viz,
    axis
  );

  return limitedAxisColumns;
};

export const getLimitedVisualizationConfigColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const keys: AdBreakdownSpecsColumn['propertyName'][] = Object.values(
    specs.visualization.config[axis]
  )
    .map((group) => group.keys)
    .flat()
    .filter(Boolean);

  const limitedKeys = limitVisualizationColumns<AdBreakdownSpecsColumn['propertyName']>(
    keys,
    viz,
    axis
  );

  const columns = specs.visualization.columns.filter((c) =>
    limitedKeys.includes(c.propertyName)
  ) as AdBreakdownSpecsColumn[];

  return columns;
};

export const getAllLimitedVisualizationColumns = (
  specs: AdBreakdownSpecs,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  return [
    ...getLimitedVisualizationConfigColumns(specs, AxisAssignment.X, viz),
    ...getLimitedVisualizationConfigColumns(specs, AxisAssignment.Y, viz),
    ...getLimitedVisualizationConfigColumns(specs, AxisAssignment.SERIES, viz)
  ];
};
