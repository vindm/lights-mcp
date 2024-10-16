import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { groupVisualizationColumnKeysByFormat } from '#/src/hooks/AdBreakdownModel/visualization/columns/groupVisualizationColumnKeysByFormat';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';

export const buildVisualizationAxisGroups = (props: {
  axis: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { axis, columns, modelFieldsMap } = props;

  const axisColumns = getVisualizationAxisColumns(columns, axis);

  const groupedAxis = groupVisualizationColumnKeysByFormat({
    keys: axisColumns.map((column) => column.propertyName),
    modelFieldsMap
  });

  return groupedAxis;
};
