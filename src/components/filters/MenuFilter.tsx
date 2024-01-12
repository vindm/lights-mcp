'use client';
import React from 'react';
import { Dropdown, DropdownProps, DropdownMenu, DropdownLabel, MenuKey } from '#/packages/ui';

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
  value?: MenuKey;
  className?: string;
  label?: string;
  onChange: (value: MenuKey) => void;
}

export default function MenuFilter(props: MenuFilterProps) {
  const { label, value, options, disabled, onChange, ...rest } = props;

  const selectedProperty = options?.find((it) => it.value === value);
  const selectedKeys = [value] as MenuKey[];
  const disabledKeys = options.filter((it) => it.disabled).map((it) => it.value) as MenuKey[];

  return (
    <Dropdown
      size={'xs'}
      withChevron
      color={'tertiary'}
      {...rest}
      icon={selectedProperty?.imgSrc}
      label={<DropdownLabel prefix={label} label={selectedProperty?.label} />}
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
            <div className={'flex gap-x-2'}>
              {typeof option.imgSrc === 'string' ? (
                <img className='h-5 w-5 text-gray-500' aria-hidden='true' src={option.imgSrc} />
              ) : typeof option.imgSrc === 'function' ? (
                option.imgSrc({ className: 'h-5 w-5 text-gray-500', 'aria-hidden': 'true' })
              ) : (
                option.imgSrc
              )}
              {option.label}
            </div>
          )
        }))}
      />
    </Dropdown>
  );
}
