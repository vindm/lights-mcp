import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownSpecsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

export const MeasurementSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownSpecsVisualization;
  value: MetricsDropdownOption['value'];
  options: MetricsDropdownOption[];
  disabled?: boolean;
}> = (props) => {
  const { model, visualization, value, options, disabled } = props;

  const selected = model.modelData.visualizations[ChartType.LINE].columns.find(
    (c) => c.axisAssignment === AxisAssignment.Y
  )?.propertyName;

  const handleMeasurementChange = (v: MenuKey) => {
    model.setVisualizations(ChartType.LINE, {
      ...visualization,
      columns: visualization.columns.map((column) => {
        if (column.axisAssignment === AxisAssignment.Y) {
          return {
            propertyName: v as string,
            axisAssignment: AxisAssignment.Y,
            fromTableColumns: true,
            name: null,
            timeBucket: null
          };
        } else {
          return column;
        }
      })
    });
  };

  return (
    <MetricsDropdown
      key={selected}
      withChevron
      buttonProps={{ isStatic: disabled }}
      selectionMode={'single'}
      selectedKeys={[selected as MenuKey]}
      options={options}
      label={<DropdownLabel label={options?.find((it) => it.value === selected)?.label} />}
      onAction={handleMeasurementChange}
    />
  );
};
