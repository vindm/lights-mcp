import React from 'react';
import { Selection } from 'react-aria-components';
import {
  MetricsDropdown,
  MetricsDropdownOption,
  MetricsDropdownProps
} from '#/src/components/metrics/MetricsDropdown';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const MeasurementsSelect: React.FC<{
  columns: AdBreakdownSpecs['columns'];
  setColumns: AdBreakdownModel['setColumns'];
  options: MetricsDropdownOption[];
  label: MetricsDropdownProps['label'];
  display: MetricsDropdownProps['display'];
}> = (props) => {
  const { columns, setColumns, options, label = 'Change columns', display = 'edit' } = props;

  const selectedKeys = columns.map((it) => it.propertyName);
  const handleMeasurementsChange = (keys: Selection) => {
    setColumns([...Array.from(keys).map((key) => createBaseColumn(key as string))]);
  };

  return (
    <MetricsDropdown
      display={display}
      label={label}
      selectionMode={'multiple'}
      options={options}
      selectedKeys={selectedKeys}
      onSelectionChange={handleMeasurementsChange}
    />
  );
};
