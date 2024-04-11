import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import { useSummaryQuery } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ModelField } from '#/src/types/ModelField';
import { TableSummary, calcSummary } from './summary/calcSummary';

export const useTableSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: any[];
  isPublic?: boolean;
}): TableSummary | null => {
  const { model, dataFields, queryResult, isPublic } = props;
  const breakdown = model.modelData.config.breakdown;

  const withSummary = useFlag('superads.table.summary');
  const { data: summary } = useSummaryQuery({
    model,
    enabled: withSummary,
    isPublic
  });

  return useMemo<TableSummary | null>(() => {
    return summary && dataFields?.length && queryResult?.length
      ? calcSummary(breakdown, queryResult, summary)
      : null;
  }, [breakdown, queryResult, summary]);
};
