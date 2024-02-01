import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import type { AdBreakdownModel, AdBreakdownSpecsVisualization } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { useSetAxisColumns } from '#/src/components/visualizations/useSetAxisColumns';

export const MeasurementSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
  options?: MetricsDropdownOption[];
  disabled?: boolean;
}> = (props) => {
  const { model, options, disabled } = props;

  const [selected, setSelected] = useSetAxisColumns(model, ChartType.LINE, 100);

  return (
    <div className='flex-1'>
      {options ? (
        <MetricsDropdown
          key={selected[0]}
          withChevron
          buttonProps={{ isStatic: disabled }}
          selectionMode={'single'}
          selectedKeys={selected as MenuKey[]}
          options={options}
          label={<DropdownLabel label={options?.find((it) => it.value === selected[0])?.label} />}
          onAction={(v) => setSelected([v])}
        />
      ) : (
        <MetricsTagsPlaceholder count={1} />
      )}
    </div>
  );
};
