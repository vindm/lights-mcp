import React from 'react';
import { Checkbox, CheckboxProps } from '#/packages/ui';

export interface ColoredCheckboxProps extends Omit<CheckboxProps, 'color'> {
  color: string;
}

export const ColoredCheckbox: React.FC<ColoredCheckboxProps> = ({
  color = 'primary-5',
  isSelected,
  ...props
}) => {
  return (
    <Checkbox
      {...props}
      color={'tertiary'}
      isSelected={isSelected}
      className={isSelected ? `bg-${color} border-${color}` : `hover:border-${color}`}
    />
  );
};
