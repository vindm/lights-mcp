import { useMemo } from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { isAIDimension, isCustomDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { useSummaryQuery } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { TableSummary, calcSummary } from './summary/calcSummary';

export const useTableSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: { [key: string]: string | number | object }[];
  enabled?: boolean;
  isPublic?: boolean;
}): TableSummary | null => {
  const { model, enabled, dataFields, queryResult, isPublic } = props;
  const breakdowns = model.modelData.config.breakdowns;

  const { modelFieldsMap } = useModelFieldsByAdsAccounts(model.adsAccounts);

  const isCustomOrAIBreakdowns = breakdowns.some((breakdown) => {
    const modelField = modelFieldsMap?.get(breakdown);
    return modelField && (isCustomDimension(modelField) || isAIDimension(modelField));
  });

  const { data: summary } = useSummaryQuery({
    model,
    isPublic,
    enabled: Boolean(enabled !== false && (queryResult?.length || 0) > 0) && !isCustomOrAIBreakdowns
  });

  return useMemo<TableSummary | null>(() => {
    return summary &&
      breakdowns.length &&
      dataFields?.length &&
      queryResult?.length &&
      !isCustomOrAIBreakdowns
      ? calcSummary(breakdowns, queryResult, summary)
      : null;
  }, [breakdowns, queryResult, summary, dataFields?.length, isCustomOrAIBreakdowns]);
};
