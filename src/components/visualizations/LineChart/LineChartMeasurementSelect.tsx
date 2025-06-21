import React, { useCallback } from 'react';
import type { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { DropdownLabel, MenuKey } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
import { MetricsDropdown, MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTagsPlaceholder';
import { ChartProps } from '#/src/components/visualizations/Chart/types';

export const LineChartMeasurementSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumns: ChartProps['selectedColumns'];
  setSelectedColumns: ChartProps['setSelectedColumns'];
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled } = props;
  const selectedOption = options?.find((it) => it.value === selectedColumns?.[0]);

  const handleMeasurementChange = useCallback(
    (menuKey?: MenuKey) => {
      setSelectedColumns?.((selectedColumns) =>
        Array.from(
          new Set([menuKey as AdBreakdownSpecsColumn['propertyName'], ...(selectedColumns || [])])
        )
      );
    },
    [setSelectedColumns]
  );

  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(
    selectedColumns?.[0],
    handleMeasurementChange
  );

  return options ? (
    <MetricsDropdown
      withChevron
      buttonProps={{ isStatic: disabled }}
      selectionMode={'single'}
      selectedKeys={[selectedKey] as MenuKey[]}
      options={options}
      label={<DropdownLabel label={selectedOption?.label} />}
      onAction={onAction}
      weight={'outline'}
    />
  ) : (
    <MetricsTagsPlaceholder count={1} />
  );
};
