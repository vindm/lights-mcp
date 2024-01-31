import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';

export const MeasurementSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
  options?: MetricsDropdownOption[];
  disabled?: boolean;
}> = (props) => {
  const { model, options, disabled } = props;

  const selected = model.modelData.visualizations[ChartType.LINE].columns.find(
    (c) => c.axisAssignment === AxisAssignment.Y
  )?.propertyName;

  const handleChange = (propertyName: MenuKey) => {
    model.setAxisColumns([propertyName as string], AxisAssignment.Y);
  };

  return (
    <div className='flex-1'>
      {options ? (
        <MetricsDropdown
          key={selected}
          withChevron
          buttonProps={{ isStatic: disabled }}
          selectionMode={'single'}
          selectedKeys={[selected as MenuKey]}
          options={options}
          label={<DropdownLabel label={options?.find((it) => it.value === selected)?.label} />}
          onAction={handleChange}
        />
      ) : (
        <MetricsTagsPlaceholder count={1} />
      )}
    </div>
  );
};
