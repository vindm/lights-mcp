import React from 'react';
import type { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { MenuKey } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags } from '#/src/components/metrics/MetricsTags';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTagsPlaceholder';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  value?: AdBreakdownSpecsColumn['propertyName'][];
  readOnly?: boolean;
  colorScale?: (key: string) => string;
  onChange: (v: MenuKey[]) => void;
  extraStart?: React.ReactNode;
}> = React.memo((props) => {
  const { value: initialValue, onChange: initialOnChange, options, readOnly, colorScale } = props;

  const [value, onChange] = useImmediateItemState<AdBreakdownSpecsColumn['propertyName'][]>(
    initialValue,
    initialOnChange
  );

  const limit = visualizationsConfig[ChartType.BAR].axes[AxisAssignment.Y].max ?? Infinity;
  const limited = value?.length >= limit;

  return options ? (
    <MetricsTags
      aria-label={'Selected Measurements'}
      className='flex-1'
      value={value}
      options={options}
      readOnly={readOnly}
      disabled={limited}
      tooltipMsg={limited ? `Chart is limited to ${limited} columns` : undefined}
      colorScale={colorScale}
      onChange={onChange}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
});
