import React, { useMemo } from 'react';
import type { MenuKey } from '#/packages/ui';
import { ChartType } from '#/src/types/ChartType';
import {
  AdBreakdownModel,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { GALLERY_METRICS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  colorScale: (key: string) => string;
}> = (props) => {
  const { model, options, disabled, colorScale } = props;

  const selected = model
    .getAxisColumns(AxisAssignment.Y, ChartType.GALLERY)
    .map((column) => column.propertyName);

  const handleChange = (v: MenuKey[]) => {
    model.setAxisColumns(v as string[], AxisAssignment.Y);
  };

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selected}
      options={options}
      disabled={disabled}
      limit={GALLERY_METRICS_LIMIT}
      colorScale={colorScale}
      onChange={handleChange}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
