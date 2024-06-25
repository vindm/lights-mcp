import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export const MeasurementSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumn?: AdBreakdownSpecsColumn['propertyName'] | null;
  setSelectedColumn: (v: MenuKey) => void;
}> = (props) => {
  const { selectedColumn, setSelectedColumn, options, disabled } = props;
  const selectedOption = options?.find((it) => it.value === selectedColumn);

  return options ? (
    <MetricsDropdown
      withChevron
      buttonProps={{ isStatic: disabled }}
      selectionMode={'single'}
      selectedKeys={[selectedColumn] as MenuKey[]}
      options={options}
      label={<DropdownLabel label={selectedOption?.label} />}
      onAction={setSelectedColumn}
    />
  ) : (
    <MetricsTagsPlaceholder count={1} />
  );
};
