import React from 'react';
import { DropdownLabel, IMenuItem } from '#/packages/ui';

export interface SelectLabelProps {
  open?: boolean;
  prefix?: React.ReactNode;
  placeholder?: React.ReactNode;
  multiple?: boolean;
  selectedProperties: IMenuItem[];
}

export const SelectLabel: React.FC<SelectLabelProps> = (props) => {
  const { open, placeholder, prefix, selectedProperties, multiple } = props;

  if (placeholder && !selectedProperties.length) {
    return <span className={open ? 'inherit' : 'text-gray-500'}>{placeholder}</span>;
  }

  const label = multiple ? (
    <div className={''}>
      {selectedProperties.map((prop) => (
        <span key={prop.id}>{prop.label}</span>
      ))}
    </div>
  ) : (
    selectedProperties[0]?.label
  );

  return <DropdownLabel prefix={prefix} label={label} />;
};
