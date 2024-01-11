'use client';
import React, { useEffect, useState } from 'react';
import { MenuTrigger, Popover } from 'react-aria-components';
import type { PopoverProps } from 'react-aria-components';
import { classNames } from '../../utils/classNames';
import { DropdownButton, DropdownButtonProps } from './DropdownButton';

export type DropdownProps = Pick<
  DropdownButtonProps,
  | 'size'
  | 'color'
  | 'weight'
  | 'wFull'
  | 'icon'
  | 'iconProps'
  | 'ToggleIcon'
  | 'isLoading'
  | 'isStatic'
  | 'tip'
> & {
  className?: string;
  open?: boolean;
  disabled?: boolean;
  placement?: PopoverProps['placement'];
  label?: React.ReactNode;
  withChevron?: boolean;
  width?: string;
  Button?: React.ReactNode | React.FC<DropdownButtonProps>;
  buttonProps?: Partial<DropdownButtonProps>;
  children: React.ReactNode;
  onOpenChange?: (isOpen: boolean) => void;
};

export const Dropdown = (props: DropdownProps) => {
  const {
    className,
    size,
    color,
    weight,
    icon,
    iconProps,
    wFull,
    open,
    tip,
    disabled,
    isLoading,
    isStatic,
    placement = 'bottom start',
    label,
    withChevron,
    width,
    Button = DropdownButton,
    ToggleIcon,
    buttonProps,
    children,
    onOpenChange
  } = props;

  const [isOpen, setIsOpen] = useState(open);

  const handleOpenChange = (isOpen: boolean) => {
    setIsOpen(isOpen);
    onOpenChange?.(isOpen);
  };

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  return (
    <MenuTrigger isOpen={isOpen && !disabled} onOpenChange={handleOpenChange}>
      {typeof Button === 'function' ? (
        <Button
          size={size}
          color={color}
          weight={weight}
          wFull={wFull}
          isOpen={isOpen}
          isStatic={isStatic}
          isLoading={isLoading}
          isDisabled={disabled}
          withChevron={withChevron}
          tip={tip}
          icon={icon}
          iconProps={iconProps}
          ToggleIcon={ToggleIcon}
          {...buttonProps}
        >
          {label}
        </Button>
      ) : (
        Button
      )}
      <Popover
        placement={placement}
        style={{ width }}
        className={classNames(
          className,
          'overflow-y-auto bg-white rounded shadow-lg ring-1 ring-black ring-opacity-5',
          'entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
        )}
      >
        {children}
      </Popover>
    </MenuTrigger>
  );
};

export const DropdownLabel = (props) => {
  const { imgSrc, prefix, label } = props;

  return (
    <>
      {typeof imgSrc === 'string' ? (
        <img className='h-4 w-4 mr-2' aria-hidden='true' src={imgSrc} />
      ) : typeof imgSrc === 'function' ? (
        imgSrc({ className: 'h-4 w-4 mr-2', 'aria-hidden': 'true' })
      ) : (
        imgSrc
      )}
      {prefix && <span className='text-gray-500 mr-1'>{prefix}</span>}
      <span className={classNames('truncate', !label && 'opacity-0')}>{label || 'No value'}</span>
    </>
  );
};

export default Dropdown;
