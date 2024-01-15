import React from 'react';
import { DropdownLabel, IMenuItem } from '#/packages/ui';

export interface SelectLabelProps {
  prefix?: React.ReactNode;
  multiple?: boolean;
  selectedProperties: IMenuItem[];
}

export const SelectLabel: React.FC<SelectLabelProps> = (props) => {
  const { prefix, selectedProperties, multiple } = props;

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
