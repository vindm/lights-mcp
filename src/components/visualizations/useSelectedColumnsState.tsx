import { useCallback, useMemo } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { getLimitedVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getLimitedVisualizationAxisColumns';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { isSuperadsMetric } from '#/packages/model-field';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';

export type UseSelectedColumnsState = [
  AdBreakdownSpecsColumn['propertyName'][],
  (
    columns:
      | (AdBreakdownSpecsColumn | string)[]
      | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
  ) => void
];

export const useSelectedColumns = (props: {
  model: AdBreakdownModel;
  data: AdBreakdownResult;
}): UseSelectedColumnsState => {
  const { model, data } = props;
  const { modelData } = model;
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  const currentColumns = useMemo(
    () =>
      getLimitedVisualizationColumns(
        modelData,
        AxisAssignment.Y,
        modelData.config.selectedVisualization,
        !(modelData.config.selectedVisualization === ChartType.LINE && data?.result?.length === 1)
      ).map((column) => column.propertyName),
    [modelData, data?.result?.length]
  );

  const setSelectedColumns = useCallback(
    (
      selectedColumns:
        | (AdBreakdownSpecsColumn | string)[]
        | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
    ) => {
      const metricsUseAnalytics = (newColumns) => {
        const deletedColumns = currentColumns?.filter((column) => !newColumns?.includes(column));
        const addedColumns = newColumns?.filter((column) => !currentColumns?.includes(column));

        const metrics = [...deletedColumns, ...addedColumns];

        analytics.track('metrics.use', {
          subscriptionType: subscription?.type,
          subscriptionStatus: subscription?.status,
          type: deletedColumns.length > 0 ? 'delete' : 'add',
          metric: metrics[0],
          superadsScore: metrics.some((metric) => isSuperadsMetric(metric))
        });
      };

      model.setVisualizationColumns((prev) => {
        let newColumns = selectedColumns;
        if (typeof selectedColumns === 'function') {
          newColumns = selectedColumns(prev.map((c) => c.propertyName));
        }

        metricsUseAnalytics(newColumns);
        return newColumns;
      }, AxisAssignment.Y);
    },
    [model, currentColumns, analytics, subscription]
  );

  return [currentColumns, setSelectedColumns];
};
