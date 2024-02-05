import React from 'react';
import type { MenuKey } from '#/packages/ui';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { useColumnsColorScale } from '#/src/components/visualizations/useColorScale';
import { GALLERY_METRICS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  setSelectedColumns: (v: MenuKey[]) => void;
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled } = props;

  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: ChartType.GALLERY
  });

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selectedColumns}
      options={options}
      disabled={disabled}
      limit={GALLERY_METRICS_LIMIT}
      colorScale={selectedColumnColorScale}
      onChange={setSelectedColumns}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
