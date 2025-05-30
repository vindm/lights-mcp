'use client';
import { useCallback, useMemo, useState } from 'react';
import { IMenuItem, IMenuItemsGroup, MenuKey } from '../Menu';
import { UseMenuSearch, useMenuSearch } from '../Menu/MenuSearch/useMenuSearch';

export const useDropdownMenu = (props: {
  value?: MenuKey | MenuKey[];
  selectedKeys?: MenuKey[] | Set<MenuKey>;
  disabledKeys?: MenuKey[] | Set<MenuKey>;
  hiddenKeys?: MenuKey[] | Set<MenuKey>;
  open?: boolean;
  options: IMenuItem[];
  groups?: IMenuItemsGroup[];
  onChange?: (value: MenuKey | MenuKey[]) => void;
  onOpenChange?: (isOpen: boolean) => void;
  sort?: UseMenuSearch<IMenuItem>['sort'];
  withMultiple?: boolean;
}) => {
  const {
    value: initialValue,
    selectedKeys: initialSelectedKeys = initialValue,
    options,
    hiddenKeys: initialHiddenKeys,
    disabledKeys: initialDisabledKeys,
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

  const finalHiddenKeys = useMemo(
    () => [...(initialHiddenKeys || []), ...(hiddenKeys || [])],
    [initialHiddenKeys, hiddenKeys]
  );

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

  const disabledKeys = useMemo<MenuKey[]>(
    () =>
      (initialDisabledKeys && Array.from(initialDisabledKeys)) ||
      options.filter((it) => it.disabled).map((it) => it.id as MenuKey),
    [options, initialDisabledKeys]
  );

  const selectedKeys = useMemo<MenuKey[]>(
    () =>
      (
        (Array.isArray(initialSelectedKeys) ? initialSelectedKeys : [initialSelectedKeys]).filter(
          Boolean
        ) as MenuKey[]
      ).slice(0, withMultiple ? undefined : 1),
    [initialSelectedKeys, withMultiple]
  );

  const selectedKeysSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);

  const selectedProperties = useMemo(
    () => options.filter((it) => selectedKeysSet.has(it.id)),
    [options, selectedKeysSet]
  );

  const [multiple, setMultiple] = useState<boolean>(withMultiple && selectedProperties?.length > 1);

  const setValue = useCallback(
    (selection) => {
      onChange?.(multiple ? Array.from(selection || []) : selection, selectedKeys);
    },
    [selectedKeys, onChange, multiple]
  );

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
    value: selectedKeys,
    setValue,
    open,
    setOpen,
    multiple,
    setMultiple,
    sort,
    filter,
    onFilterChange,
    hiddenKeys: finalHiddenKeys,
    disabledKeys,
    selectedKeys,
    selectedProperties,
    onOpenChange: handleOpenChange
  };
};
