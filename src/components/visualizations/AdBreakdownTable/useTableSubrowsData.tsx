import { useQueries } from '@tanstack/react-query';
import { useMemo } from 'react';
import { objectHash } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { getAdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useTableSubrowsData = (props) => {
  const { model, subModel, data, getPlaceholderData, disabled, expandedState } = props;

  const reportFiltersHash = String(objectHash(model.modelData?.config?.filters));

  const queries = useQueries({
    queries: (data?.result || []).map((datum, datumIndex) => {
      const finalModelData: AdBreakdownSpecs = {
        pagination: {
          pageNumber: 0,
          pageSize: 5
        },
        config: {
          ...subModel.modelData.config,
          dynamicFilters: [
            datum && model.modelData.config.breakdowns.map
              ? {
                  operator: LOGICAL_OPERATOR.AND,
                  conditions: model.modelData.config.breakdowns.map((breakdown) => ({
                    propertyName: breakdown as string,
                    operator: STRING_COMPARISON.EQUALS,
                    value: datum[breakdown]
                  }))
                }
              : null
          ].filter(Boolean)
        },
        columns: subModel.modelData.columns
      };

      return {
        queryKey: disabled
          ? getAdBreakdownResultQueryKeyByPublicKey(
              model.id,
              compileRequestParams(finalModelData, ChartType.TABLE),
              reportFiltersHash
            )
          : getAdBreakdownResultQueryKey(
              model.id,
              compileRequestParams(finalModelData, ChartType.TABLE),
              reportFiltersHash
            ),
        queryFn: ({ queryKey, signal }) => {
          return httpClient
            .post(
              queryKey[3]
                ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], ChartType.TABLE)
                : getAdBreakdownResultQueryUrl(queryKey[1], ChartType.TABLE),
              queryKey[2],
              { signal }
            )
            .then((res) => {
              if (res?.status === 'NOT_SET') {
                throw new Error('Report is not ready');
              }

              return res;
            });
        },
        enabled: Boolean(!expandedState || expandedState?.[datumIndex])
      };
    })
  });

  const dataWithSubrows = useMemo(() => {
    return {
      ...data,
      result: data?.result.map((datum, index) => {
        const subRowsData = queries[index];

        if (subRowsData) {
          return {
            ...datum,
            subRows: subRowsData?.data
              ? subRowsData?.data.result
              : getPlaceholderData(Math.min(5, datum.countAdId))
          };
        } else {
          return datum;
        }
      })
    };
  }, [data, queries, getPlaceholderData]);

  return {
    queries,
    data: dataWithSubrows
  };
};
