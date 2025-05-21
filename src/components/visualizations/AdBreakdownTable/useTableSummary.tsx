import { useMemo } from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { useSummaryQuery } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { TableSummary, calcSummary } from './summary/calcSummary';

export const useTableSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: any[];
  enabled?: boolean;
  isPublic?: boolean;
}): TableSummary | null => {
  const { model, enabled, dataFields, queryResult, isPublic } = props;
  const breakdowns = model.modelData.config.breakdowns;

  const { data: summary } = useSummaryQuery({
    model,
    isPublic,
    enabled: Boolean(enabled !== false && (queryResult?.length || 0) > 0)
  });

  return useMemo<TableSummary | null>(() => {
    return summary && breakdowns.length && dataFields?.length && queryResult?.length
      ? calcSummary(breakdowns, queryResult, summary)
      : null;
  }, [breakdowns, queryResult, summary, dataFields?.length]);
};
