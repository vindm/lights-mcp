'use client';
import React, { useState } from 'react';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { SelectLabel } from './SelectLabel';
import type { SelectOption } from './types';
import { useSelectItems } from './useSelectItems';
import {
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownMenuSearchField,
  DropdownProps
} from '../Dropdown';
import type { MenuKey } from '../Menu';
import { IMenuItem } from '../Menu';

export interface SelectProps extends Omit<DropdownProps, 'children' | 'label'> {
  multiple?: boolean;
  withSearch?: boolean;
  label?:
    | React.ReactNode
    | ((selectedProperties: IMenuItem[], state: { open: boolean }) => React.ReactNode);
  placeholder?: React.ReactNode;
  searchPlaceholder?: React.ReactNode;
  value?: MenuKey | MenuKey[];
  options: SelectOption[];
  disabledKeys?: MenuKey[];
  optionsFooter?: React.ReactNode;
  matchOptions?: (option: SelectOption[], filter: string) => MenuKey[];
  onChange?: DropdownMenuProps['onAction'];
  onSelectionChange?: DropdownMenuProps['onSelectionChange'];
  MenuSectionHeaderComponent?: DropdownMenuProps['MenuSectionHeaderComponent'];
}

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
    matchOptions,
    onChange,
    onSelectionChange,
    searchPlaceholder,
    MenuSectionHeaderComponent,
    ...rest
  } = props;

  const items = useSelectItems({ options });
  const [open, setOpen] = useState(props.open);

  const { filter, filteredKeys, onFilterChange } = useMenuSearch<SelectOption>(options, {
    hiddenKeys,
    matchOptions
  });

  const selectedKeys = (Array.isArray(value) ? value : [value]).filter(Boolean) as MenuKey[];
  const disabledKeys: MenuKey[] =
    initialDisabledKeys || options.filter((it) => it.disabled).map((it) => it.value);

  const selectedProperties = items?.filter((it) => it.id && selectedKeys.includes(it.id));

  return (
    <Dropdown
      withChevron
      type={'menu'}
      size={'xs'}
      color={'tertiary'}
      className={'!max-h-[50vh]'}
      label={
        typeof label === 'function' ? (
          label(selectedProperties, { open })
        ) : (
          <SelectLabel
            open={open}
            prefix={label}
            selectedProperties={selectedProperties}
            multiple={multiple}
            placeholder={placeholder}
          />
        )
      }
      {...rest}
      onOpenChange={setOpen}
      open={open}
    >
      {withSearch ? (
        <DropdownMenuSearchField
          autoFocus={open}
          value={filter}
          placeholder={searchPlaceholder}
          onChange={(e) => onFilterChange(e.target.value)}
        />
      ) : null}
      <DropdownMenu
        className={'max-h-[auto]'}
        selectionMode={multiple ? 'multiple' : 'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        hiddenKeys={filteredKeys}
        withCheckMark={false}
        items={items}
        MenuSectionHeaderComponent={MenuSectionHeaderComponent}
        onAction={onChange}
        onSelectionChange={onSelectionChange}
      />
      {optionsFooter}
    </Dropdown>
  );
};
