import React from 'react';
import { Selection } from 'react-aria-components';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import {
  MetricsDropdown,
  MetricsDropdownOption,
  MetricsDropdownProps
} from '#/src/components/metrics/MetricsDropdown';

export const MeasurementsSelect: React.FC<{
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  options: MetricsDropdownOption[];
  label: MetricsDropdownProps['label'];
  display: MetricsDropdownProps['display'];
}> = (props) => {
  const { columns, setColumns, options, label = 'Add column' } = props;

  const selectedKeys = columns.map((it) => it.propertyName);
  const handleMeasurementsChange = (keys: Selection) => {
    setColumns([...Array.from(keys).map((key) => createBaseColumn(key as string))]);
  };

  return (
    <MetricsDropdown
      label={label}
      selectionMode={'multiple'}
      weight={'ghost'}
      options={options}
      selectedKeys={selectedKeys}
      onSelectionChange={handleMeasurementsChange}
    />
  );
};
