import { useCallback, useMemo, useState } from 'react';
import { IMenuItem, IMenuItemsGroup, MenuKey } from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';

export const useDropdownMenu = (props: {
  value: IMenuItem['id'] | IMenuItem['id'][];
  open?: boolean;
  options: IMenuItem[];
  groups?: IMenuItemsGroup[];
}) => {
  const { value, options, groups: initialGroups, open: initialOpen = false } = props;

  const [open, setOpen] = useState(initialOpen);

  const groups = useMemo<IMenuItemsGroup[]>(() => {
    const grouped =
      initialGroups ||
      options.reduce(
        (groups, { group, ...item }) => ({
          ...groups,
          [group || '']: { items: [...((group && groups[group]?.items) || []), item] }
        }),
        {} as Record<string, { items: IMenuItem[] }>
      );

    return Object.keys(grouped).map((header) => ({
      header,
      items: grouped[header].items,
      collapsible: options.length > 8,
      expanded: true
    }));
  }, [options, initialGroups]);

  const { filter, filteredKeys: hiddenKeys, onFilterChange } = useMenuSearch<IMenuItem>(options);

  const selectedKeys = useMemo<MenuKey[]>(
    () => (Array.isArray(value) ? value : [value]).filter(Boolean) as MenuKey[],
    [value]
  );
  const disabledKeys = useMemo<MenuKey[]>(
    () => options.filter((it) => it.disabled).map((it) => it.id as MenuKey),
    [options]
  );
  const selectedProperties = useMemo(
    () => options?.filter((it) => it.id && selectedKeys.includes(it.id)),
    [options, selectedKeys]
  );

  const onOpenChange = useCallback(
    (isOpen: boolean) => {
      onFilterChange('');
      setOpen(isOpen);
    },
    [onFilterChange]
  );

  return {
    open,
    setOpen,
    groups,
    hiddenKeys,
    disabledKeys,
    selectedKeys,
    selectedProperties,
    filter,
    onFilterChange,
    onOpenChange
  };
};
