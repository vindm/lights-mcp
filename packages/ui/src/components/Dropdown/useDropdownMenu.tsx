'use client';
import { useCallback, useMemo, useState } from 'react';
import { Key } from 'react-aria-components';
import { IMenuItem, IMenuItemsGroup, MenuKey } from '../Menu';
import { UseMenuSearch, useMenuSearch } from '../Menu/MenuSearch/useMenuSearch';

export const useDropdownMenu = (props: {
  value: IMenuItem['id'] | IMenuItem['id'][];
  open?: boolean;
  options: IMenuItem[];
  groups?: IMenuItemsGroup[];
  onChange?: (value: Key[]) => void;
  onOpenChange?: (isOpen: boolean) => void;
  sort?: UseMenuSearch<IMenuItem>['sort'];
  withMultiple?: boolean;
}) => {
  const {
    value: initialValue,
    options,
    groups: initialGroups,
    open: initialOpen = false,
    onChange,
    onOpenChange,
    withMultiple = true
  } = props;

  const [open, setOpen] = useState(initialOpen);

  const {
    filter,
    filteredKeys: hiddenKeys,
    onFilterChange,
    sort
  } = useMenuSearch<IMenuItem>(options);

  const groups = useMemo<IMenuItemsGroup[]>(() => {
    const grouped =
      initialGroups ||
      options.reduce(
        (groups, { group, ...item }) => ({
          ...groups,
          [group || '']: { items: [...(groups[group || '']?.items || []), item] }
        }),
        {} as Record<string, { items: IMenuItem[] }>
      );

    return Object.keys(grouped).map((header) => ({
      header,
      ...grouped[header],
      collapsible: options.length > 8
    }));
  }, [options, initialGroups]);

  console.log({
    groups
  });

  const disabledKeys = useMemo<MenuKey[]>(
    () => options.filter((it) => it.disabled).map((it) => it.id as MenuKey),
    [options]
  );

  const selectedKeys = useMemo<MenuKey[]>(
    () =>
      (
        (Array.isArray(initialValue) ? initialValue : [initialValue]).filter(Boolean) as MenuKey[]
      ).slice(0, withMultiple ? undefined : 1),
    [initialValue, withMultiple]
  );

  const selectedProperties = useMemo(
    () => options?.filter((it) => it.id && selectedKeys.includes(it.id)),
    [options, selectedKeys]
  );

  const value = selectedKeys;
  const setValue = onChange;
  const [multiple, setMultiple] = useState<boolean>(withMultiple && selectedProperties?.length > 1);

  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      onFilterChange('');
      setOpen(isOpen);
      onOpenChange?.(isOpen);
      if (isOpen) {
        setMultiple?.(withMultiple && selectedProperties?.length > 1);
      }
    },
    [onFilterChange, selectedProperties?.length, withMultiple]
  );

  return {
    groups,
    value,
    setValue,
    open,
    setOpen,
    multiple,
    setMultiple,
    sort,
    filter,
    onFilterChange,
    hiddenKeys,
    disabledKeys,
    selectedKeys,
    selectedProperties,
    onOpenChange: handleOpenChange
  };
};
