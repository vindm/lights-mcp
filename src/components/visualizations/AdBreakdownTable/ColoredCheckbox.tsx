import React from 'react';
import { Checkbox, CheckboxProps, classNames } from '#/packages/ui';

export interface ColoredCheckboxProps extends Omit<CheckboxProps, 'color'> {
  color: string;
}

export const ColoredCheckbox: React.FC<ColoredCheckboxProps> = React.memo(
  ({ color = 'primary-500', isSelected, ...props }) => {
    return (
      <Checkbox
        {...props}
        color={'tertiary'}
        isSelected={isSelected}
        tickClassName={classNames(
          'transition-all',
          props.tickClassName,
          isSelected
            ? `bg-${color} border-${color} group-hover/checkbox:border-black/20 hover:border-black/20`
            : `group-hover/checkbox:border-${color} hover:border-${color}`
        )}
      />
    );
  }
);
