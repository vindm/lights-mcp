'use client';
import React from 'react';
import classNames from 'classnames';
import { Dropdown, DropdownMenu, DropdownProps, DropdownMenuKey } from '#/src/components/Dropdown';

export interface MenuFilterProps
  extends Pick<DropdownProps, 'color' | 'size' | 'buttonProps' | 'disabled' | 'wFull'> {
  options: { value: string; imgSrc?: string; label: string; disabled?: boolean }[];
  value?: DropdownMenuKey;
  className?: string;
  label?: string;
  onChange: (value: DropdownMenuKey) => void;
}

export default function MenuFilter(props: MenuFilterProps) {
  const { label, value, options, onChange, ...rest } = props;

  const selectedProperty = options?.find((it) => it.value === value);
  const selectedKeys = [value] as DropdownMenuKey[];
  const disabledKeys = options
    .filter((it) => it.disabled)
    .map((it) => it.value) as DropdownMenuKey[];

  return (
    <Dropdown
      withChevron
      color={'tertiary'}
      {...rest}
      label={
        <>
          {selectedProperty?.imgSrc && (
            <img className='h-4 w-4 mr-1' aria-hidden='true' src={selectedProperty?.imgSrc} />
          )}
          {label && <span className='text-gray-500'>{label}</span>}
          <span className={classNames('truncate', !selectedProperty && 'opacity-0')}>
            {selectedProperty?.label || 'No value'}
          </span>
        </>
      }
    >
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        onAction={onChange}
        items={options.map((option) => ({
          id: option.value,
          label: (
            <>
              {option.imgSrc && (
                <img className='h-5 w-5 text-gray-500' aria-hidden='true' src={option.imgSrc} />
              )}
              {option.label}
            </>
          )
        }))}
      />
    </Dropdown>
  );
}
