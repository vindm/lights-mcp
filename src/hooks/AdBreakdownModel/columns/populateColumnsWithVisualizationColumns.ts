import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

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
