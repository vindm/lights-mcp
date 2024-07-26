import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationColumns';
import { groupVisualizationColumnKeysByFormat } from '#/src/hooks/AdBreakdownModel/visualization/columns/groupVisualizationColumnKeysByFormat';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';

export const buildVisualizationAxisGroups = (props: {
  axis: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { axis, columns, modelFieldsMap } = props;

  const axisColumns = getVisualizationColumns(columns, axis);

  const groupedAxis = groupVisualizationColumnKeysByFormat({
    keys: axisColumns.map((column) => column.propertyName),
    modelFieldsMap
  });

  return groupedAxis;
};
