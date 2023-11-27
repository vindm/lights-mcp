import React, { useMemo } from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import {
  Dropdown,
  DropdownProps,
  DropdownMenu,
  DropdownMenuItems,
  DropdownMenuKey,
  DropdownMenuProps,
  DropdownMenuSection
} from '#/src/components/Dropdown';
import { getMetricCardDataFromField, MetricCard } from '#/src/components/metrics/MetricCard';

export type MetricsDropdownProps = Omit<DropdownProps, 'children'> & {
  options: {
    value: DropdownMenuKey;
    label: string;
    disabled?: boolean;
    description?: string;
    group?: string;
  }[];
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

  const disabledKeys = useMemo(
    () => options.filter((it) => it.disabled).map((it) => it.value) as DropdownMenuKey[],
    [options]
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

  const groups: Record<string, { items: DropdownMenuItems }> = items.reduce(
    (groups, { group, ...item }) => ({
      ...groups,
      [group || '']: { items: [...(groups[group]?.items || []), item] }
    }),
    {}
  );

  return (
    <Dropdown
      size={'xs'}
      color={'tertiary'}
      buttonProps={{ flex: true }}
      label={
        <>
          Add metric
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </>
      }
      {...rest}
    >
      <DropdownMenu
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        selectionMode={selectionMode}
        onAction={onAction}
        onSelectionChange={onSelectionChange}
        {...menuProps}
      >
        {Object.keys(groups).map((header) => (
          <DropdownMenuSection
            key={header}
            header={header}
            items={groups[header].items}
            selectionMode={selectionMode}
          />
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};
