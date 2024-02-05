import React from 'react';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import type { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export const MeasurementSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumns?: AdBreakdownSpecsColumn['propertyName'][];
  setSelectedColumns: (v: MenuKey[]) => void;
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled } = props;

  return (
    <div className='flex-1'>
      {options ? (
        <MetricsDropdown
          withChevron
          buttonProps={{ isStatic: disabled }}
          selectionMode={'single'}
          selectedKeys={selectedColumns as MenuKey[]}
          options={options}
          label={
            <DropdownLabel
              label={options?.find((it) => it.value === selectedColumns?.[0])?.label}
            />
          }
          onAction={(v) => setSelectedColumns([v])}
        />
      ) : (
        <MetricsTagsPlaceholder count={1} />
      )}
    </div>
  );
};
