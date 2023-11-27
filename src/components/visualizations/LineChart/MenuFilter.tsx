'use client';
import React from 'react';
import classNames from 'classnames';
import { DropdownMenuKey } from '#/src/components/Dropdown';
import { MetricsDropdown, MetricsDropdownProps } from '#/src/components/metrics/MetricsDropdown';

export interface MenuFilterProps
  extends Pick<
    MetricsDropdownProps,
    'color' | 'size' | 'buttonProps' | 'disabled' | 'wFull' | 'options'
  > {
  value?: DropdownMenuKey;
  className?: string;
  onChange: (value: DropdownMenuKey) => void;
}

export default function MenuFilter(props: MenuFilterProps) {
  const { value, options, onChange, ...rest } = props;

  const selectedProperty = options?.find((it) => it.value === value);
  const selectedKeys = [value] as DropdownMenuKey[];

  return (
    <MetricsDropdown
      withChevron
      label={
        <span className={classNames('truncate', !selectedProperty && 'opacity-0')}>
          {selectedProperty?.label || 'No value'}
        </span>
      }
      options={options}
      selectedKeys={selectedKeys}
      selectionMode={'single'}
      onAction={onChange}
      {...rest}
    />
  );
}
