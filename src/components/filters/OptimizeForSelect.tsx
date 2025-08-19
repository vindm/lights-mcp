import React, { useMemo } from 'react';
import { Key } from 'react-aria-components';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getMeasurementOptions } from '#/packages/model-field/utils/getMeasurementOptions';
import { DropdownLabel, MenuKey, useImmediateItemState } from '#/packages/ui';
import { MetricsDropdown } from '../metrics/MetricsDropdown';

export const OptimizeForSelect: React.FC<{
  value?: string;
  onChange: (value: string) => void;
  adsAccountIds: string[];
}> = ({ value, onChange, adsAccountIds }) => {
  const [selectedKey, onAction] = useImmediateItemState<MenuKey>(value, onChange);
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);
  const measurementOptions = useMemo(() => {
    return [...(getMeasurementOptions(modelFields) || [])];
  }, [modelFields]);

  const selectedOption = measurementOptions.find((option) => option.value === selectedKey);

  return (
    <MetricsDropdown
      withSearch={measurementOptions.length > 10}
      withChevron
      color={'white'}
      // containerClassName={'w-full'}
      size={'sm'}
      weight={'outline'}
      selectionMode={'single'}
      selectedKeys={[selectedKey] as MenuKey[]}
      options={measurementOptions}
      label={<DropdownLabel prefix='Optimize for:' label={selectedOption?.label} />}
      onAction={onAction as (key: Key | Key[]) => void}
    />
  );
};
