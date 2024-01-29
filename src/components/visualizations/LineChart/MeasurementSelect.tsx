import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownStatsVisualization,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

export const MeasurementSelect: React.FC<{
  model: AdBreakdownModel;
  visualization: AdBreakdownStatsVisualization;
  value: MetricsDropdownOption['value'];
  options: MetricsDropdownOption[];
  disabled?: boolean;
}> = (props) => {
  const { model, visualization, value, options, disabled } = props;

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
      key={
        model.modelData.visualizations[ChartType.LINE].columns.find(
          (c) => c.axisAssignment === AxisAssignment.Y
        )?.propertyName
      }
      withChevron
      buttonProps={{ isStatic: disabled }}
      selectionMode={'single'}
      selectedKeys={[value as MenuKey]}
      options={options}
      label={
        <DropdownLabel
          label={
            options?.find(
              (it) =>
                it.value ===
                model.modelData.visualizations[ChartType.LINE].columns.find(
                  (c) => c.axisAssignment === AxisAssignment.Y
                )?.propertyName
            )?.label
          }
        />
      }
      onAction={handleMeasurementChange}
    />
  );
};
