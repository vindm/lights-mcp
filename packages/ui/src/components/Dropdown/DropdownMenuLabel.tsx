import { PlusIcon } from '@heroicons/react/16/solid';
import React from 'react';
import { DropdownLabel } from './DropdownLabel';
import { IMenuItem } from '../Menu';

export interface SelectLabelProps {
  open?: boolean;
  prefix?: React.ReactNode;
  placeholder?: React.ReactNode;
  multiple?: boolean;
  selectedProperties: IMenuItem[];
}

export const DropdownMenuLabel: React.FC<SelectLabelProps> = (props) => {
  const { open, placeholder, prefix, selectedProperties, multiple } = props;

  const label =
    placeholder && !selectedProperties.length ? (
      <span className={open ? 'inherit' : 'text-gray-500'}>{placeholder}</span>
    ) : multiple ? (
      <div className={'flex items-center truncate gap-x-1.5'}>
        <span className={'truncate'}>{selectedProperties?.[0]?.label}</span>
        {selectedProperties.length > 1 ? (
          <div
            className={
              'flex items-center gap-x-px bg-black/10 px-1 pr-1.5 rounded text-[10px] font-semibold'
            }
          >
            <PlusIcon className={'w-2 h-2'} />
            {selectedProperties.length - 1}
          </div>
        ) : null}
      </div>
    ) : (
      selectedProperties[0]?.label
    );

  return (
    <div className={'flex items-center truncate gap-x-0.5'}>
      <DropdownLabel
        icon={selectedProperties?.[0]?.selectedIcon || selectedProperties?.[0]?.icon}
        prefix={prefix}
        label={label}
      />
    </div>
  );
};
