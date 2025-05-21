import { getVisualizationAxisColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { groupVisualizationColumnKeysByFormat } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/groupVisualizationColumnKeysByFormat';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const buildVisualizationAxisGroups = (props: {
  axis: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { axis, columns, modelFieldsMap } = props;

  const axisColumns = getVisualizationAxisColumns(columns, axis);

  const groupedAxis = groupVisualizationColumnKeysByFormat({
    columns: axisColumns,
    modelFieldsMap
  });

  return groupedAxis;
};
