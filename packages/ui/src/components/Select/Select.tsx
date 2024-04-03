'use client';
import React, { useMemo, useState } from 'react';
import { SelectLabel } from './SelectLabel';
import type { SelectOption } from './types';
import { useSelectItems } from './useSelectItems';
import { Dropdown, DropdownMenu, DropdownMenuSearchField, DropdownProps } from '../Dropdown';
import type { MenuKey } from '../Menu';
import { matchMenuItem } from '../Menu';

export interface SelectProps extends Omit<DropdownProps, 'children'> {
  multiple?: boolean;
  withSearch?: boolean;
  label?: React.ReactNode;
  placeholder?: React.ReactNode;
  value?: MenuKey | MenuKey[];
  options: SelectOption[];
  disabledKeys?: MenuKey[];
  optionsFooter?: React.ReactNode;
  matchOption?: (option: SelectOption, filter: string) => boolean;
  onChange?: (value: MenuKey) => void;
  onSelectionChange?: (values: MenuKey[]) => void;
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
    disabledKeys: initialDisabledKeys,
    matchOption = defaultMatchOption,
    onChange,
    onSelectionChange,
    ...rest
  } = props;

  const items = useSelectItems({ options });
  const [open, setOpen] = useState(props.open);
  const [filter, setFilter] = useState<string | undefined>(undefined);

  const selectedKeys = (Array.isArray(value) ? value : [value]).filter(Boolean) as MenuKey[];
  const disabledKeys: MenuKey[] =
    initialDisabledKeys || options.filter((it) => it.disabled).map((it) => it.value);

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
        selectionMode={multiple ? 'multiple' : 'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={filteredKeys}
        withCheckMark={false}
        items={items}
        onAction={onChange}
        onSelectionChange={onSelectionChange}
        className={'max-h-[auto]'}
      />
      {optionsFooter}
    </Dropdown>
  );
};
