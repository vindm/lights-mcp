import React from 'react';
import type { MenuKey } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { useColumnsColorScale } from '#/src/components/visualizations/useColorScale';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
      limit={visualizationDeclarations[ChartType.GALLERY].axes[AxisAssignment.Y].limit ?? Infinity}
      colorScale={selectedColumnColorScale}
      onChange={setSelectedColumns}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
