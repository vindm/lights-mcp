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

    const configFiltersHash = objectHash(value.config.filters);

    const visualizationConfigHashWithoutSelectedRows = getAdBreakdownResultQueryHash(
      {
        ...value,
        config: {
          ...value.config,
          selectedRows: undefined
        }
      },
      value.config.selectedVisualization
    );
    const visualizationConfigHash = objectHash({
      visualizationConfigHashWithoutSelectedRows,
      selectedRows: value.config.selectedRows
    });

    return {
      configFiltersHash,
      tableConfigHash,
      tableConfigHashWithoutPageNumber,
      visualizationConfigHash,
      visualizationConfigHashWithoutSelectedRows
    };
  }, [value]);
