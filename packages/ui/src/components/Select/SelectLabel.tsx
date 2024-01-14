import React from 'react';
import { DropdownLabel, IMenuItem } from '#/packages/ui';

export const SelectLabel = (props: {
  prefix?: React.ReactNode;
  multiple?: boolean;
  selectedProperties: IMenuItem[];
}) => {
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
