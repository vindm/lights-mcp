import React from 'react';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags } from '#/src/components/metrics/MetricsTags';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTagsPlaceholder';
import { useColumnsColorScale } from '#/src/components/visualizations/Chart/scale/useColorScale';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumns?: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled } = props;

  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns
  });

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selectedColumns}
      options={options}
      disabled={disabled}
      limit={visualizationsConfig[ChartType.GALLERY].axes[AxisAssignment.Y].max ?? Infinity}
      colorScale={selectedColumnColorScale}
      onChange={setSelectedColumns}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
