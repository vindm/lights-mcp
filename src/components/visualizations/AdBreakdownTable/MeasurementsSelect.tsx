import React from 'react';
import { Selection } from 'react-aria-components';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const MeasurementsSelect: React.FC<{
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  options: MetricsDropdownOption[];
}> = (props) => {
  const { columns, setColumns, options } = props;

  const selectedKeys = columns.map((it) => it.propertyName);
  const handleMeasurementsChange = (keys: Selection) => {
    setColumns([...Array.from(keys).map((key) => createBaseColumn(key as string))]);
  };

  return (
    <MetricsDropdown
      display={'edit'}
      selectionMode={'multiple'}
      options={options}
      selectedKeys={selectedKeys}
      onSelectionChange={handleMeasurementsChange}
    />
  );
};
