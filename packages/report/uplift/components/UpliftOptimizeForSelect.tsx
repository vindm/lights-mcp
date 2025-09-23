'use client';

import React from 'react';
import { Key } from 'react-aria-components';
import { DropdownLabel, MenuKey, useImmediateItemState } from '#/packages/ui';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { UpliftMetric } from '../queries/useUpliftMetricsQuery';

export const UpliftOptimizeForSelect: React.FC<{
  metrics?: UpliftMetric[];
  value?: string;
  onChange: (value: string) => void;
}> = ({ metrics, value, onChange }) => {
  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(value, onChange);

  const selectedOption = metrics?.find((option) => option.propertyName === selectedKey);

  return (
    <MetricsDropdown
      withChevron
      color={'white'}
      size={'sm'}
      weight={'outline'}
      selectionMode={'single'}
      selectedKeys={[selectedKey] as MenuKey[]}
      options={
        metrics?.map((metric) => ({
          id: metric.propertyName,
          value: metric.propertyName,
          label: metric.name
        })) || []
      }
      label={<DropdownLabel prefix='Optimize for:' label={selectedOption?.name} />}
      onAction={onAction as (key: Key | Key[]) => void}
    />
  );
};
