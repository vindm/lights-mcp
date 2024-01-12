import React from 'react';
import { classNames, MenuSearchField, MenuSearchFieldProps } from '#/packages/ui';

export type DropdownMenuSearchFieldProps = MenuSearchFieldProps;

export const DropdownMenuSearchField: React.FC<MenuSearchFieldProps> = (props) => {
  return (
    <MenuSearchField
      {...props}
      className={classNames('bg-white p-2 pb-2 sticky top-0 z-10', props.className)}
    />
  );
};
