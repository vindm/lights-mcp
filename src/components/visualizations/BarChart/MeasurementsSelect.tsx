import React from 'react';
import type { MenuKey } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { BAR_METRICS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  colorScale: (key: string) => string;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  setSelectedColumns?: (v: MenuKey[]) => void;
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled, colorScale } = props;

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selectedColumns}
      options={options}
      disabled={disabled}
      limit={BAR_METRICS_LIMIT}
      colorScale={colorScale}
      onChange={setSelectedColumns}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
