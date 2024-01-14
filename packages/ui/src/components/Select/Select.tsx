'use client';
import React from 'react';
import type { MenuKey } from '../Menu';
import { Dropdown, DropdownMenu, DropdownProps } from '../Dropdown';
import { useSelectItems } from './useSelectItems';
import type { SelectOption } from './types';
import { SelectLabel } from './SelectLabel';

export interface SelectProps
  extends Pick<DropdownProps, 'color' | 'size' | 'buttonProps' | 'disabled' | 'wFull'> {
  multiple?: boolean;
  label?: React.ReactNode;
  value?: MenuKey;
  options: SelectOption[];
  onChange: (value: MenuKey) => void;
}

export const Select: React.FC<SelectProps> = (props) => {
  const { label, value, options, multiple, onChange, ...rest } = props;

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);
  const disabledKeys: MenuKey[] = options.filter((it) => it.disabled).map((it) => it.value);

  const items = useSelectItems({ options });

  const selectedProperties = items?.filter((it) => it.id && selectedKeys.includes(it.id));

  return (
    <Dropdown
      withChevron
      size={'xs'}
      color={'tertiary'}
      label={
        <SelectLabel prefix={label} selectedProperties={selectedProperties} multiple={multiple} />
      }
      {...rest}
    >
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        items={items}
        onAction={onChange}
      />
    </Dropdown>
  );
};
