import React, { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel, AdBreakdownSpecsVisualization } from '#/src/types/AdBreakdownModel';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useSetAxisColumns } from '#/src/components/visualizations/useSetAxisColumns';
import { GALLERY_METRICS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  colorScale: (key: string) => string;
}> = (props) => {
  const { model, options, disabled, colorScale } = props;

  const [selected, setSelected] = useSetAxisColumns(model, ChartType.GALLERY);

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selected}
      options={options}
      disabled={disabled}
      limit={GALLERY_METRICS_LIMIT}
      colorScale={colorScale}
      onChange={setSelected}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
