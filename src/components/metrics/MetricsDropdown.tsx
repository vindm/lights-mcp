import { PlusIcon } from '@heroicons/react/20/solid';
import { PencilIcon } from '@heroicons/react/24/outline';
import React, { useMemo, useState } from 'react';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  IMenuItemsGroup,
  MenuKey,
  MenuSearchEmptyResult
} from '#/packages/ui';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { MetricCard, getMetricCardDataFromField } from './MetricCard';

export type MetricsDropdownOption = IMenuItem & {
  value: MenuKey;
  label: string;
  description?: string;
  display: string;
};

export type MetricsDropdownProps = Omit<DropdownProps, 'children'> & {
  display?: 'edit' | 'add';
  options: MetricsDropdownOption[];
  selectedKeys?: DropdownMenuProps['selectedKeys'];
  selectionMode?: DropdownMenuProps['selectionMode'];
  onAction?: DropdownMenuProps['onAction'];
  onSelectionChange?: DropdownMenuProps['onSelectionChange'];
  menuProps?: Omit<
    DropdownMenuProps,
    'selectedKeys' | 'selectionMode' | 'onAction' | 'onSelectionChange'
  >;
};

export const MetricsDropdown: React.FC<MetricsDropdownProps> = (props) => {
  const {
    options,
    display,
    menuProps,
    selectedKeys,
    selectionMode = 'multiple',
    placeholder = 'Search metric...',
    onAction,
    onSelectionChange,
    buttonProps,
    ...rest
  } = props;

  const [open, setOpen] = useState(false);

  const disabledKeys = useMemo(
    () => options.filter((it) => it.disabled).map((it) => it.value) as MenuKey[],
    [options]
  );

  const items = useMemo<MetricsDropdownOption[]>(
    () =>
      options.map(({ description, ...option }) => {
        const metricData =
          description &&
          getMetricCardDataFromField({
            name: option.label,
            description: description
          });

        return {
          ...option,
          id: option.value,
          tooltip: metricData ? <MetricCard {...metricData} /> : null
        };
      }),
    [options]
  );

  const groups = useMemo<IMenuItemsGroup[]>(() => {
    const grouped = items.reduce(
      (groups, { group, ...item }) => ({
        ...groups,
        [group || '']: { items: [...((group && groups[group]?.items) || []), item] }
      }),
      {} as Record<string, { items: IMenuItem[] }>
    );

    return Object.keys(grouped).map((header) => ({
      header,
      items: grouped[header].items,
      collapsible: true
    }));
  }, [items]);

  const {
    filter,
    filteredKeys: hiddenKeys,
    onFilterChange,
    sort
  } = useMenuSearch<MetricsDropdownOption>(items);

  const icon = useMemo(() => {
    if (display == 'edit') {
      return PencilIcon;
    } else if (selectionMode == 'multiple' || display === 'add') {
      return PlusIcon;
    } else {
      return undefined;
    }
  }, [selectionMode, display]);

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'white'}
      weight='outline'
      width={'350px'}
      buttonProps={{
        flex: true,
        toggleIconProps: display === 'edit' ? { className: 'w-3 h-3 mr-0 ml-2' } : {},
        className: !open ? 'bg-white' : '',
        isActive: open,
        ...buttonProps
      }}
      onOpenChange={(isOpen) => {
        onFilterChange('');
        setOpen(isOpen);
      }}
      icon={icon}
      label={display == 'edit' ? 'Change metrics' : 'Add metric'}
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onFilterChange(e.target.value)}
      />
      <DropdownMenu
        groups={groups}
        autoFocus={false}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={hiddenKeys}
        selectionMode={selectionMode}
        onAction={onAction}
        onSelectionChange={onSelectionChange}
        emptyList={filter ? <MenuSearchEmptyResult /> : undefined}
        sortFn={sort}
        data-userflow-id={`metrics-dropdown-menu`}
        {...menuProps}
      />
    </Dropdown>
  );
};
