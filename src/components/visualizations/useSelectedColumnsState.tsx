import { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { isSuperadsMetric } from '#/packages/model-field';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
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
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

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
      _selectedColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
    ) => {
      const newColumns =
        typeof _selectedColumns === 'function' ? _selectedColumns() : _selectedColumns;

      const deletedColumns = selectedColumns.filter((column) => !newColumns?.includes(column));
      const addedColumns = newColumns?.filter((column) => !selectedColumns?.includes(column));

      const metrics = [...deletedColumns, ...addedColumns];

      analytics.track('metrics.use', {
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status,
        type: deletedColumns.length > 0 ? 'delete' : 'add',
        metrics,
        superadsScore: metrics.some((metric) => isSuperadsMetric({ propertyName: metric }))
      });

      model.setVisualizationColumns(
        typeof _selectedColumns === 'function'
          ? (prev) => _selectedColumns(prev.map((c) => c.propertyName))
          : _selectedColumns,
        AxisAssignment.Y
      );
    },
    [model.setVisualizationColumns, selectedColumns]
  );

  return [selectedColumns, setSelectedColumns];
};
