import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef } from 'react';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

export const useIsWaitingForReportUpdate = (props) => {
  const { report, modelData, enabled, isPublic, onFiltersChange } = props;

  const lastFilters = useRef<AdBreakdownSpecsFilter[] | undefined>(report?.specs?.config?.filters);
  const lastUpdatedAt = useRef<number | undefined>(report?.updatedAt);

  const isFiltersChanged = useMemo(
    () => enabled && !isEqual(modelData.config.filters, lastFilters.current),
    [enabled, modelData.config.filters, lastFilters.current]
  );

  const isWaitingForReportUpdate =
    !isPublic && isFiltersChanged && lastUpdatedAt.current === report?.updatedAt;

  const needToWaitForReportUpdate = modelData.config.breakdown !== Breakdown.AD_ID;

  useEffect(() => {
    lastUpdatedAt.current = report?.updatedAt;

    if (enabled !== false && !isEqual(lastFilters.current, report?.specs?.config?.filters)) {
      lastFilters.current = report?.specs?.config?.filters;
      onFiltersChange?.(lastFilters.current);
    }
  }, [report?.updatedAt, onFiltersChange]);

  return {
    isWaitingForReportUpdate,
    needToWaitForReportUpdate
  };
};
