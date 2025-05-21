import { useMemo } from 'react';
import { getAdBreakdownResultQueryHash } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { objectHash } from '#/packages/ui';

export const useModelHashes = (value: AdBreakdownSpecs) =>
  useMemo(() => {
    const tableConfigHashWithoutPageNumber = getAdBreakdownResultQueryHash(
      {
        ...value,
        pagination: {
          ...value.pagination,
          pageNumber: 0
        }
      },
      ChartType.TABLE
    );
    const tableConfigHash = objectHash({
      tableConfigHashWithoutPageNumber,
      pageNumber: value.pagination?.pageNumber || 0
    });

    const visualizationConfigHash = getAdBreakdownResultQueryHash(
      value,
      value.config.selectedVisualization
    );

    return {
      tableConfigHash,
      tableConfigHashWithoutPageNumber,
      visualizationConfigHash
    };
  }, [value]);
