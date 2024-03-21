import React, { useCallback, useMemo, useState } from 'react';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuSearchField,
  DropdownProps,
  matchMenuItem,
  MenuKey,
  SelectLabel,
  SelectOption,
  SelectProps,
  useSelectItems
} from '#/packages/ui';
import type { AdsAccount } from '#/src/types/Workspace';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { useDimensionsOptions } from '#/src/hooks/useDimensionsOptions';
import { getMeasurementOptions } from '#/src/components/metrics/utils';

export const PropertyControl: React.FC<
  Pick<SelectProps, 'label' | 'value' | 'onChange'> &
    Omit<DropdownProps, 'children'> & {
      adsAccountId?: AdsAccount['id'];
    }
> = (props) => {
  const { label, value, adsAccountId, onChange, onOpenChange, ...rest } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);
  const metricItems = useMemo<SelectOption[]>(
    () =>
      (getMeasurementOptions(modelFields) || []).map(({ description, ...opt }) => ({
        ...opt,
        tooltip: description
      })),
    [modelFields]
  );
  const fieldItems = useDimensionsOptions({ adsAccountId });

  const fieldOptions = useSelectItems({ options: [...fieldItems, ...metricItems] });

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);
  const hiddenFieldKeys = useMemo(
    () =>
      filter
        ? [...fieldItems, ...metricItems]
            .filter((option) => !matchMenuItem(option.label, filter))
            .map((it) => it.value)
            .filter(Boolean)
        : [],
    [filter, fieldOptions]
  );

  const selected = fieldOptions?.find((it) => it.id === value);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      setOpen(isOpen);
      onOpenChange?.(isOpen);
      setFilter(undefined);
    },
    [onOpenChange]
  );

  const handleChange = useCallback(
    (id: MenuKey) => {
      onChange(id);
      handleOpenChange(false);
    },
    [onChange, handleOpenChange]
  );

  const handleFilterChange = useCallback((e) => setFilter(e.target.value), []);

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
