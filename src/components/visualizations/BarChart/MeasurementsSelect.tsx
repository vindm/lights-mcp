import React from 'react';
import type { MenuKey } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  value?: AdBreakdownSpecsColumn['propertyName'][];
  readOnly?: boolean;
  colorScale: (key: string) => string;
  selectedColumns: AdBreakdownSpecsColumn['propertyName'][][];
  onChange: (v: MenuKey[]) => void;
}> = (props) => {
  const { selectedColumns, value, onChange, options, readOnly, colorScale } = props;
  const limit = visualizationDeclarations[ChartType.BAR].axes[AxisAssignment.Y].limit ?? Infinity;
  const limited = selectedColumns.length >= limit;

  return options ? (
    <MetricsTags
      className='flex-1'
      value={value}
      options={options}
      readOnly={readOnly}
      disabled={limited}
      tooltipMsg={limited ? `Bar chart is limited to ${limited} columns` : undefined}
      colorScale={colorScale}
      onChange={onChange}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
