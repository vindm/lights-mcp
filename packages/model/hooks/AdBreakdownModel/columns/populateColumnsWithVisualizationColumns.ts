import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';

export const populateColumnsWithVisualizationColumns = (
  columns: AdBreakdownSpecsColumn[],
  visualizationColumns: (AdBreakdownSpecsColumn | string)[]
) => {
  return [
    ...columns,
    ...(visualizationColumns
      .map(createBaseColumn)
      .filter(
        (column) =>
          column && columns.every((tableColumn) => tableColumn.propertyName !== column.propertyName)
      ) as AdBreakdownSpecsColumn[])
  ];
};
