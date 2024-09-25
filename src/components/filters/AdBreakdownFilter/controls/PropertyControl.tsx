import React, { useCallback, useMemo, useState } from 'react';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuSearchField,
  DropdownProps,
  MenuKey,
  SelectLabel,
  SelectOption,
  SelectProps,
  matchMenuItem,
  useSelectItems
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { getMeasurementOptions } from '#/src/components/metrics/utils';
import { useDimensionsOptions } from '#/src/hooks/ModelField/useDimensionsOptions';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdsAccount } from '#/src/types/AdsAccount';

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountId?: AdsAccount['id'];
    }
> = (props) => {
  const { label, value, adsAccountId, onChange, onOpenChange, ...rest } = props;

  const { modelFields } = useModelFields(adsAccountId);
  const metricItems = useMemo<SelectOption[]>(
    () =>
      (getMeasurementOptions(modelFields) || []).map(({ description, ...opt }) => ({
        ...opt,
        collapsible: true,
        tooltip: description
      })),
    [modelFields]
  );
  const fieldItems = useDimensionsOptions({ adsAccountId });

  const allItems = useMemo(() => [...fieldItems, ...metricItems], [fieldItems, metricItems]);

  const fieldOptions = useSelectItems({ options: allItems });

  const [open, setOpen] = useState(false);

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);

  const selected = fieldOptions?.find((it) => it.id === value);

  const { filter, filteredKeys: hiddenFieldKeys, onFilterChange } = useMenuSearch(fieldOptions);

  const handleFilterChange = useCallback((e) => onFilterChange(e.target.value), []);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen);
      onOpenChange?.(isOpen);
      onFilterChange('');
    },
    [onOpenChange, onFilterChange]
  );

  const handleChange = useCallback(
    (id: MenuKey) => {
      onChange(id);
      handleOpenChange(false);
    },
    [onChange, handleOpenChange]
  );

  const dropLabel = useMemo(
    () => <SelectLabel prefix={label} selectedProperties={selected ? [selected] : []} />,
    [label, selected]
  );

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      wFull
      label={dropLabel}
      open={open}
      onOpenChange={handleOpenChange}
      {...rest}
    >
      <DropdownMenuSearchField value={filter} onChange={handleFilterChange} autoFocus />
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        hiddenKeys={hiddenFieldKeys}
        items={fieldOptions}
        withCheckMark={false}
        onAction={handleChange}
        emptyList={'No matched items'}
      />
    </Dropdown>
  );
};
