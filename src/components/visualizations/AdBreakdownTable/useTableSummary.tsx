import { useMemo } from 'react';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import { useSummaryQuery } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { TableSummary, calcSummary } from './summary/calcSummary';

export const useTableSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: any[];
  isPublic?: boolean;
}): TableSummary | null => {
  const { model, dataFields, queryResult, isPublic } = props;
  const breakdown = model.modelData.config.breakdown;

  const { data: summary } = useSummaryQuery({
    model,
    isPublic,
    enabled: Boolean(queryResult?.length > 0)
  });

  return useMemo<TableSummary | null>(() => {
    return summary && dataFields?.length && queryResult?.length
      ? calcSummary(breakdown, queryResult, summary)
      : null;
  }, [breakdown, queryResult, summary]);
};
