import { limitVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/limitVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

export const getVisualizationAxisColumns = (
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment
) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};

export const getLimitedVisualizationConfigColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const keys: AdBreakdownSpecsColumn['propertyName'][] = specs.visualization?.config[axis]
    ? Object.values(specs.visualization.config[axis])
        .map((group) => group.keys as string[])
        .flat()
        .filter(Boolean)
    : [];

  const limitedKeys = limitVisualizationColumns<AdBreakdownSpecsColumn['propertyName']>(
    keys,
    viz,
    axis
  );

  const columns = specs.visualization?.columns.filter((c) =>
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
