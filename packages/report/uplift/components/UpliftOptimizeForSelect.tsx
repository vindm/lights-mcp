'use client';

import React from 'react';
import { Key } from 'react-aria-components';
import { DropdownLabel, MenuKey, useImmediateItemState } from '#/packages/ui';
import { MetricsDropdown } from '#/src/components/metrics/MetricsDropdown';
import { UPLIFT_METRICS } from '../constants';

// Only CTR and CPC are allowed for uplift reports
const UPLIFT_METRIC_OPTIONS = [
  { id: UPLIFT_METRICS.CTR, value: UPLIFT_METRICS.CTR, label: 'CTR (Click-through Rate)' },
  { id: UPLIFT_METRICS.CPC, value: UPLIFT_METRICS.CPC, label: 'CPC (Cost per Click)' }
] as const;

export const UpliftOptimizeForSelect: React.FC<{
  value?: string;
  onChange: (value: string) => void;
}> = ({ value, onChange }) => {
  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(value, onChange);

  const selectedOption = UPLIFT_METRIC_OPTIONS.find((option) => option.value === selectedKey);

  return (
    <MetricsDropdown
      withChevron
      color={'white'}
      size={'sm'}
      weight={'outline'}
      selectionMode={'single'}
      selectedKeys={[selectedKey] as MenuKey[]}
      options={UPLIFT_METRIC_OPTIONS}
      label={<DropdownLabel prefix='Optimize for:' label={selectedOption?.label} />}
      onAction={onAction as (key: Key | Key[]) => void}
    />
  );
};
