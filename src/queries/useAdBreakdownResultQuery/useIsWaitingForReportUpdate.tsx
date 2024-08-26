import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

type UseIsWaitingForReportUpdateProps = {
  report: any;
  modelData: any;
  enabled: boolean;
  isPublic: boolean;
  onFiltersChange: (d: any) => void;
};

export const useIsWaitingForReportUpdate = (props: UseIsWaitingForReportUpdateProps) => {
  const { report, modelData, enabled, isPublic, onFiltersChange } = props;

  const lastUpdatedAt = useRef<number | undefined>(report?.updatedAt);

  const [lastFilters, setLastFilters] = useState<AdBreakdownSpecsFilter[] | undefined>(
    report?.specs?.config?.filters
  );

  const isFiltersChanged = useMemo(() => {
    return enabled && !isEqual(modelData.config.filters || [], lastFilters || []);
  }, [enabled, modelData.config.filters, lastFilters]);

  const isWaitingForReportUpdate =
    !isPublic && isFiltersChanged && lastUpdatedAt.current === report?.updatedAt;

  const needToWaitForReportUpdate = modelData.config.breakdown !== Breakdown.AD_ID;

  useEffect(() => {
    lastUpdatedAt.current = report?.updatedAt;
    if (enabled !== false && !isEqual(lastFilters || [], report?.specs?.config?.filters || [])) {
      setLastFilters(report?.specs?.config?.filters);
      onFiltersChange?.(lastFilters);
    }
  }, [report?.updatedAt, onFiltersChange]);

  return {
    isWaitingForReportUpdate,
    needToWaitForReportUpdate
  };
};
