import React, { useMemo, useState } from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import {
  Dropdown,
  DropdownProps,
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuGroup,
  DropdownMenuItems,
  DropdownMenuKey,
  DropdownMenuSearchEmptyResult,
  DropdownMenuSearchField,
  DropdownMenuSeparatorPlaceholder
} from '#/packages/ui';
import { getMetricCardDataFromField, MetricCard } from '#/src/components/metrics/MetricCard';

type MetricsDropdownOption = {
  value: DropdownMenuKey;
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

const contains = (label: string, filter: string) =>
  label.match(new RegExp(filter.replace(' ', '.*'), 'mi'));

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
    () => options.filter((it) => it.disabled).map((it) => it.value) as DropdownMenuKey[],
    [options]
  );
  const hiddenKeys = useMemo(
    () =>
      options
        .filter((it) => !contains(it.label, filter))
        .map((it) => it.value) as DropdownMenuKey[],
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

  const grouped = items.reduce(
    (groups, { group, ...item }) => ({
      ...groups,
      [group || '']: { items: [...((group && groups[group]?.items) || []), item] }
    }),
    {} as Record<string, { items: DropdownMenuItems }>
  );

  const groups: DropdownMenuGroup[] = Object.keys(grouped)
    // .sort((a, b) => (!a ? -1 : 1))
    .map((header) => ({
      header,
      items: grouped[header].items
    }));

  return (
    <Dropdown
      size={'sm'}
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
      {groups.every((group) =>
        group.items.every(
          (item) =>
            item !== DropdownMenuSeparatorPlaceholder && Array.from(hiddenKeys).includes(item.id)
        )
      ) ? (
        <DropdownMenuSearchEmptyResult />
      ) : (
        <DropdownMenu
          autoFocus={false}
          selectedKeys={selectedKeys}
          disabledKeys={disabledKeys}
          hiddenKeys={hiddenKeys}
          selectionMode={selectionMode}
          onAction={onAction}
          onSelectionChange={onSelectionChange}
          groups={groups}
          {...menuProps}
        />
      )}
    </Dropdown>
  );
};
