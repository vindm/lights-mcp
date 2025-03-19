import { useMemo } from 'react';
import { objectHash } from '#/packages/ui';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
