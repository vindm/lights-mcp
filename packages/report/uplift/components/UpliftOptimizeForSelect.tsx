'use client';

import React from 'react';
import { Key } from 'react-aria-components';
import { DropdownLabel, MenuKey, Skeleton, useImmediateItemState } from '#/packages/ui';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { UpliftMetric } from '../queries/useUpliftMetricsQuery';

export const UpliftOptimizeForSelect: React.FC<{
  metrics?: UpliftMetric[];
  value?: string;
  onChange: (value: string) => void;
}> = ({ metrics, value, onChange }) => {
  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(
    value,
    onChange as (state: Key) => void
  );

  const selectedOption = metrics?.find((option) => option.name === selectedKey);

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
          id: metric.name,
          value: metric.name,
          label: metric.name
        })) || []
      }
      label={
        selectedOption ? (
          <DropdownLabel prefix='Optimize for:' label={selectedOption.name} />
        ) : (
          <Skeleton width='120px' height='16px' />
        )
      }
      actions={[]}
      onOpenChange={() => undefined}
      onAction={onAction as (key: Key | Key[]) => void}
    />
  );
};
