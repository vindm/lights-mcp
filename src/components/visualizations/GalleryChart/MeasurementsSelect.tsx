import React from 'react';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { useColumnsColorScale } from '#/src/components/visualizations/Chart/scale/useColorScale';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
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
      limit={visualizationConfigs[ChartType.GALLERY].axes[AxisAssignment.Y].limit ?? Infinity}
      colorScale={selectedColumnColorScale}
      onChange={setSelectedColumns}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
