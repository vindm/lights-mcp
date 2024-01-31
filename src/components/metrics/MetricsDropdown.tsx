import React, { useMemo, useState } from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  IMenuItemsGroup,
  matchMenuItem,
  MenuKey,
  MenuSearchEmptyResult
} from '#/packages/ui';
import { getMetricCardDataFromField, MetricCard } from './MetricCard';

export type MetricsDropdownOption = {
  value: MenuKey;
  label: string;
  disabled?: boolean;
  description?: string;
  group?: string;
};

export type MetricsDropdownProps = Omit<DropdownProps, 'children'> & {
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
    menuProps,
    selectedKeys,
    selectionMode = 'multiple',
    onAction,
    onSelectionChange,
    ...rest
  } = props;

  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');

  const disabledKeys = useMemo(
    () => options.filter((it) => it.disabled).map((it) => it.value) as MenuKey[],
    [options]
  );
  const hiddenKeys = useMemo(
    () =>
      options.filter((it) => !matchMenuItem(it.label, filter)).map((it) => it.value) as MenuKey[],
    [options, filter]
  );

  const items = useMemo(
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

  const groups: IMenuItemsGroup[] = useMemo(() => {
    const grouped = items.reduce(
      (groups, { group, ...item }) => ({
        ...groups,
        [group || '']: { items: [...((group && groups[group]?.items) || []), item] }
      }),
      {} as Record<string, { items: IMenuItem[] }>
    );

    return Object.keys(grouped).map((header) => ({
      header,
      items: grouped[header].items
    }));
  }, [items]);

  return (
    <Dropdown
      size={'sm'}
      type={'menu'}
      color={'tertiary'}
      buttonProps={{ flex: true }}
      onOpenChange={(isOpen) => {
        setFilter('');
        setOpen(isOpen);
      }}
      ToggleIcon={selectionMode === 'multiple' ? PlusIcon : undefined}
      label={'Add metric'}
      {...rest}
    >
      <DropdownMenuSearchField
        autoFocus={open}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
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
        {...menuProps}
      />
    </Dropdown>
  );
};
