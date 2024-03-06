'use client';
import React, { useMemo, useState } from 'react';
import type { MenuKey } from '../Menu';
import { matchMenuItem } from '../Menu';
import { Dropdown, DropdownMenu, DropdownMenuSearchField, DropdownProps } from '../Dropdown';
import type { SelectOption } from './types';
import { useSelectItems } from './useSelectItems';
import { SelectLabel } from './SelectLabel';

export interface SelectProps extends Omit<DropdownProps, 'children'> {
  multiple?: boolean;
  withSearch?: boolean;
  label?: React.ReactNode;
  placeholder?: React.ReactNode;
  value?: MenuKey;
  options: SelectOption[];
  optionsFooter?: React.ReactNode;
  matchOption?: (option: SelectOption, filter: string) => boolean;
  onChange: (value: MenuKey) => void;
}

const defaultMatchOption = (option: SelectOption, filter: string) =>
  typeof option.label === 'string' ? matchMenuItem(option.label, filter) : false;

export const Select: React.FC<SelectProps & { hiddenKeys?: MenuKey[] }> = (props) => {
  const {
    label,
    value,
    options,
    hiddenKeys,
    multiple,
    withSearch,
    placeholder,
    optionsFooter,
    matchOption = defaultMatchOption,
    onChange,
    ...rest
  } = props;

  const items = useSelectItems({ options });
  const [open, setOpen] = useState(props.open);
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const selectedKeys: MenuKey[] = (Array.isArray(value) ? value : [value]).filter(Boolean);
  const disabledKeys: MenuKey[] = options.filter((it) => it.disabled).map((it) => it.value);

  const filteredKeys: MenuKey[] = useMemo(
    () => [
      ...(hiddenKeys || []),
      ...(filter
        ? options.filter((option) => !matchOption(option, filter)).map((it) => it.value)
        : [])
    ],
    [options, filter, hiddenKeys]
  );

  const selectedProperties = items?.filter((it) => it.id && selectedKeys.includes(it.id));

  return (
    <Dropdown
      withChevron
      type={'menu'}
      size={'xs'}
      color={'tertiary'}
      className={'!max-h-[50vh]'}
      label={
        <SelectLabel
          open={open}
          prefix={label}
          selectedProperties={selectedProperties}
          multiple={multiple}
          placeholder={placeholder}
        />
      }
      {...rest}
      onOpenChange={setOpen}
      open={open}
    >
      {withSearch ? (
        <DropdownMenuSearchField
          autoFocus={open}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      ) : null}
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={filteredKeys}
        withCheckMark={false}
        items={items}
        onAction={onChange}
        className={'max-h-[auto]'}
      />
      {optionsFooter}
    </Dropdown>
  );
};
