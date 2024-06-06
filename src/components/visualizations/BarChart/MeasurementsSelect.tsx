import React, { useMemo } from 'react';
import type { MenuKey } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  value?: AdBreakdownSpecsColumn['propertyName'][];
  readOnly?: boolean;
  colorScale: (key: string) => string;
  allColumns?: AdBreakdownSpecsColumn[];
  onChange: (v: MenuKey[]) => void;
}> = (props) => {
  const { value, onChange, options, readOnly, colorScale, allColumns } = props;
  const limit = visualizationConfigs[ChartType.BAR].axes[AxisAssignment.Y].limit ?? Infinity;
  const limited = value?.length >= limit;

  const finalValue = useMemo(() => {
    return allColumns
      ? [...(value || [])].sort((a, b) =>
          allColumns?.findIndex((c) => c.propertyName === a) -
            allColumns?.findIndex((c) => c.propertyName === b) >
          0
            ? 1
            : -1
        )
      : value;
  }, [allColumns, value]);

  console.log('metrics', finalValue);

  return options ? (
    <MetricsTags
      className='flex-1'
      value={finalValue}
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
