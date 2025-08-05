import React from 'react';
import {
  MenuItem as BaseMenuItem,
  MenuItemProps as BaseMenuItemProps
} from 'react-aria-components';
import { MenuItemActions, MenuItemProps, classNames } from '#/packages/ui';

import { MenuItemButton } from '#/packages/ui/src/components/Menu/MenuItemButton';

export const MenuItemContainer: React.FC<MenuItemProps & BaseMenuItemProps> = (props) => {
  const { size, item, itemClassName, hidden, selectionMode, className, iconProps, withCheckMark } =
    props;

  const { id, icon, current, disabled, buttonProps, href, target, ...rest } = item || {};

  return (
    <BaseMenuItem
      id={item?.id}
      className={({ isDisabled, isSelected }) =>
        classNames(
          'relative outline-none',
          { hidden },
          (isSelected && selectionMode === 'single') || isDisabled
            ? 'cursor-default'
            : 'cursor-pointer',
          className
        )
      }
      {...rest}
    >
      {props.children ||
        (({ isSelected, isDisabled }) => (
          <div className={'flex relative group/menu-item'} key={`check-${id}`}>
            <MenuItemButton
              {...rest}
              {...buttonProps}
              noBorder
              size={size}
              id={`check-${id}`}
              item={item}
              selected={isSelected || current}
              disabled={isDisabled || disabled}
              icon={icon}
              iconProps={iconProps}
              withCheckMark={withCheckMark}
              className={itemClassName}
              href={href}
              target={target}
            />
            <MenuItemActions item={item} />
          </div>
        ))}
    </BaseMenuItem>
  );
};
