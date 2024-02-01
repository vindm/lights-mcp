import React from 'react';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel, AdBreakdownSpecsVisualization } from '#/src/types/AdBreakdownModel';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { useSetAxisColumns } from '#/src/components/visualizations/useSetAxisColumns';
import { useColumnsColorScale } from '#/src/components/visualizations/useColorScale';
import { GALLERY_METRICS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  model: AdBreakdownModel;
  selectedColumns?: string[];
  visualization: AdBreakdownSpecsVisualization;
  options?: MetricsDropdownOption[];
  disabled?: boolean;
}> = (props) => {
  const { model, selectedColumns, options, disabled } = props;

  const [selected, setSelected] = useSetAxisColumns(model, ChartType.GALLERY);

  const selectedColumnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    visualization: ChartType.TABLE
  });

  return options ? (
    <MetricsTags
      className='flex-1'
      value={selected}
      options={options}
      disabled={disabled}
      limit={GALLERY_METRICS_LIMIT}
      colorScale={selectedColumnColorScale}
      onChange={setSelected}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
