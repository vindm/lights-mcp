import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { CategorizationReportRules } from '#/packages/report/categorization/types';
import { createBaseColumn } from './utils/columns';
import { AdBreakdownSpecs } from '../../types/AdBreakdownModel';
import { ChartType } from '../../types/ChartType';
import { TIME_RANGE_TYPE } from '../../types/TimeRangeType';

export const useDefineCategorizationReportRules = ({
  adsAccountIds,
  isPublic
}: {
  adsAccountIds: string[];
  isPublic?: boolean;
}): { isLoading: boolean; data: CategorizationReportRules } => {
  const requestData = {
    config: {
      adsAccountIds,
      filters: [],
      sort: [{ propertyName: 'spend', direction: 'DESC' }],
      convertToCurrency: 'USD',
      timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS
    },
    pagination: { pageSize: 1, pageNumber: 0 },
    columns: ['clicksCost', 'spend', 'roas'].map(createBaseColumn)
  } as unknown as AdBreakdownSpecs;

  const { data, isLoading } = useSimpleAdBreakdownResultQuery(
    'analyze-request',
    requestData,
    ChartType.TABLE,
    { enabled: !isPublic }
  );
  const result = data?.result?.[0];

  const { clicksCost: clicksCostValue, spend, roas } = result || {};

  const clicksCost = clicksCostValue ? clicksCostValue?.toFixed(0) : undefined;

  const scaledSpendThreshold = clicksCost
    ? (spend < 10000 ? clicksCost * 50 : clicksCost * 100).toString()
    : undefined;

  return { isLoading, data: { scaledSpendThreshold, roas } };
};
