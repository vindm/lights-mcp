import { DefaultError } from '@tanstack/react-query';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownSpecsColumn,
  DynamicAdBreakdownSpecs
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { CategorizationReportRules } from '../types';

export async function fetchCategorizationRules(
  adsAccountIds: string[]
): Promise<CategorizationReportRules | undefined> {
  const queryClient = getQueryClient();

  const requestData = compileRequestParams({
    config: {
      adsAccountIds,
      filters: [],
      sort: [{ propertyName: 'spend', direction: 'DESC' }],
      convertToCurrency: 'USD',
      timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS
    },
    pagination: { pageSize: 1, pageNumber: 0 },
    columns: ['clicksCost', 'spend', 'roas'].map(createBaseColumn) as AdBreakdownSpecsColumn[]
  });

  try {
    const result = await queryClient.fetchQuery<
      AdBreakdownResult,
      DefaultError,
      AdBreakdownResult,
      [string, string, DynamicAdBreakdownSpecs]
    >({
      queryKey: ['getCategorizationRules', 'analyze-request', requestData],
      queryFn: () =>
        serverFetch('/content-item/answer', {
          init: {
            method: 'POST',
            body: JSON.stringify(requestData)
          }
        })
    });

    const data = result?.result?.[0];

    const { clicksCost: clicksCostValue, spend, roas } = data || {};

    const clicksCost = clicksCostValue ? clicksCostValue?.toFixed(0) : undefined;

    const scaledSpendThreshold = clicksCost
      ? (spend < 10000 ? clicksCost * 50 : clicksCost * 100).toString()
      : undefined;

    return {
      scaledSpendThreshold,
      roas
    };
  } catch (e) {
    console.error('[ERROR] Failed to fetch categorization rules', e);
  }
}
