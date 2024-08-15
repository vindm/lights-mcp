import { useCallback, useMemo } from 'react';
import { getLimitedVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getLimitedVisualizationAxisColumns';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';

export type UseSelectedColumnsState = [
  AdBreakdownSpecsColumn['propertyName'][],
  (
    columns:
      | (AdBreakdownSpecsColumn | string)[]
      | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
  ) => void
];

export const useSelectedColumns = (props: { model: AdBreakdownModel }): UseSelectedColumnsState => {
  const { model } = props;
  const { modelData } = model;

  const selectedColumns = useMemo(
    () =>
      getLimitedVisualizationColumns(
        modelData,
        AxisAssignment.Y,
        modelData.config.selectedVisualization
      ).map((column) => column.propertyName),
    [modelData.visualization?.columns, modelData.config.selectedVisualization]
  );

  const setSelectedColumns = useCallback(
    (
      selectedColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
    ) => {
      model.setVisualizationColumns(
        typeof selectedColumns === 'function'
          ? (prev) => selectedColumns(prev.map((c) => c.propertyName))
          : selectedColumns,
        AxisAssignment.Y
      );
    },
    [model.setVisualizationColumns]
  );

  return [selectedColumns, setSelectedColumns];
};
