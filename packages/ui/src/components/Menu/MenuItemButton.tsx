import React, { memo } from 'react';
import { Button, ButtonProps, IMenuItem, MenuSelectionMode, classNames } from '#/packages/ui';
import { CheckboxTick } from '#/packages/ui/src/components/Checkbox/Checkbox';

import { MenuItemLabel } from '#/packages/ui/src/components/Menu/MenuItemLabel';

export const MenuItemButton: React.FC<
  ButtonProps & {
    selected?: boolean;
    disabled?: boolean;
    selectionMode?: MenuSelectionMode;
    withCheckMark?: boolean;
    item?: IMenuItem;
    searchKey?: string;
    label?: React.ReactNode;
  }
> = memo((props) => {
  const {
    selected,
    disabled,
    selectionMode,
    className,
    size = 'sm',
    withCheckMark,
    icon,
    item,
    searchKey,
    label,
    ...rest
  } = props;

  return (
    <Button
      component={!(item?.onClick || item?.to || item?.href) ? 'div' : undefined}
      role='button'
      color={'secondary'}
      weight={'ghost'}
      size={size}
      wFull
      flex
      // isActive={selected}
      isStatic={selected && selectionMode !== 'multiple'}
      isDisabled={disabled}
      className={classNames(
        'group relative flex items-center hover:bg-transparent hover:border-transparent outline-none text-sm px-2 transition-none font-normal',
        { 'py-4 px-4': size === 'lg' },
        { 'py-1.5': true },
        selected
          ? 'text-gray-900 bg-neutral-100 hover:bg-neutral-100'
          : disabled
            ? 'text-gray-400'
            : 'text-gray-800 hover:text-black hover:bg-neutral-50 group-hover/menu-item:text-black group-hover/menu-item:bg-neutral-50',
        !disabled &&
          (!selected || selectionMode === 'multiple' || selectionMode === 'group-multiple')
          ? 'hover:bg-neutral-100 group-hover/menu-item:bg-neutral-100'
          : '',
        disabled &&
          'text-gray-400 hover:text-gray-400 hover:bg-transparent group-hover/menu-item:bg-transparent group-hover/menu-item:text-gray-400',
        disabled && selected && 'group-hover/menu-item:bg-neutral-100',
        className
      )}
      {...rest}
      label={typeof label === 'string' ? label : searchKey}
      icon={
        withCheckMark ? (
          <CheckboxTick
            size={'sm'}
            color={selected ? 'primary' : 'white'}
            className={'fade-in'}
            isSelected={selected}
            isDisabled={disabled}
          />
        ) : (
          icon
        )
      }
    >
      {rest.children || (item && <MenuItemLabel item={item} />)}
    </Button>
  );
});
