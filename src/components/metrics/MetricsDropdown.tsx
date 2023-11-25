import React, { useMemo } from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuItems,
  DropdownMenuProps,
  DropdownMenuSection
} from '#/src/components/Dropdown';
import { getMetricCardDataFromField, MetricCard } from '#/src/components/metrics/MetricCard';

export const MetricsDropdown: React.FC<
  DropdownMenuProps & {
    options: {
      value: string;
      label: string;
      description?: string;
      group?: string;
    }[];
  }
> = (props) => {
  const { options, selectionMode = 'multiple', selectedKeys, onSelectionChange } = props;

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
      buttonProps={{
        flex: true
      }}
      label={
        <>
          Add metric
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </>
      }
    >
      <DropdownMenu
        selectionMode={selectionMode}
        selectedKeys={selectedKeys}
        onSelectionChange={onSelectionChange}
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
