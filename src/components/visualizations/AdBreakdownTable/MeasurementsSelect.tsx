import React from 'react';
import { Selection } from 'react-aria-components';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';

export const MeasurementsSelect: React.FC<{
  model: AdBreakdownModel;
  options: MetricsDropdownOption[];
}> = (props) => {
  const { model, options } = props;

  const selectedKeys = model.modelData.columns.map((it) => it.propertyName);
  const handleMeasurementsChange = (keys: Selection) => {
    model.setColumns([
      ...Array.from(keys).map((key) => ({
        propertyName: key as string,
        name: null,
        timeBucket: null,
        aggregationType: null
      }))
    ]);
  };

  return (
    <MetricsDropdown
      selectionMode={'multiple'}
      options={options}
      selectedKeys={selectedKeys}
      onSelectionChange={handleMeasurementsChange}
    />
  );
};
