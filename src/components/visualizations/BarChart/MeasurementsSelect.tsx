import React from 'react';
import type { MenuKey } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { BAR_COLUMNS_LIMIT } from './utils';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  value?: AdBreakdownSpecsColumn['propertyName'][];
  readOnly?: boolean;
  colorScale: (key: string) => string;
  selectedColumns: AdBreakdownSpecsColumn['propertyName'][][];
  onChange: (v: MenuKey[]) => void;
}> = (props) => {
  const { selectedColumns, value, onChange, options, readOnly, colorScale } = props;
  const limited = selectedColumns.length >= BAR_COLUMNS_LIMIT;

  return options ? (
    <MetricsTags
      className='flex-1'
      value={value}
      options={options}
      readOnly={readOnly}
      disabled={limited}
      tooltipMsg={limited ? `Bar chart is limited to ${BAR_COLUMNS_LIMIT} columns` : undefined}
      colorScale={colorScale}
      onChange={onChange}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
