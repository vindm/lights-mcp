'use client';
import React from 'react';
import {
  Dropdown,
  DropdownMenu,
  DropdownProps,
  DropdownMenuKey,
  DropdownLabel
} from '#/src/components/Dropdown';

export type MenuFilterOption = {
  value: string;
  imgSrc?: string;
  label: React.ReactNode;
  disabled?: boolean;
  tooltip?: string;
};

export interface MenuFilterProps
  extends Pick<DropdownProps, 'color' | 'size' | 'buttonProps' | 'disabled' | 'wFull'> {
  options: MenuFilterOption[];
  value?: DropdownMenuKey;
  className?: string;
  label?: string;
  onChange: (value: DropdownMenuKey) => void;
}

export default function MenuFilter(props: MenuFilterProps) {
  const { label, value, options, disabled, onChange, ...rest } = props;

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
        <DropdownLabel
          prefix={label}
          imgSrc={selectedProperty?.imgSrc}
          label={selectedProperty?.label}
        />
      }
    >
      <DropdownMenu
        selectionMode={'single'}
        selectedKeys={selectedKeys}
        disabledKeys={disabledKeys}
        onAction={onChange}
        items={options.map((option) => ({
          id: option.value,
          tooltip: option.tooltip,
          label: (
            <>
              {typeof option.imgSrc === 'string' ? (
                <img className='h-5 w-5 text-gray-500' aria-hidden='true' src={option.imgSrc} />
              ) : typeof option.imgSrc === 'function' ? (
                option.imgSrc({ className: 'h-5 w-5 text-gray-500', 'aria-hidden': 'true' })
              ) : (
                option.imgSrc
              )}
              {option.label}
            </>
          )
        }))}
      />
    </Dropdown>
  );
}
