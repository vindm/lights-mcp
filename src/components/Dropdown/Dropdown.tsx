'use client';
import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { DialogTrigger, Popover } from 'react-aria-components';
import type { PopoverProps } from 'react-aria-components';
import { DropdownButton, DropdownButtonProps } from './DropdownButton';

export type DropdownProps = Pick<DropdownButtonProps, 'color' | 'size' | 'wFull'> & {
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
    wFull,
    open,
    disabled,
    placement = 'bottom start',
    label,
    withChevron,
    width,
    Button = DropdownButton,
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
    <DialogTrigger isOpen={isOpen && !disabled} onOpenChange={handleOpenChange}>
      {typeof Button === 'function' ? (
        <Button
          size={size}
          color={color}
          wFull={wFull}
          isOpen={isOpen}
          isDisabled={disabled}
          withChevron={withChevron}
          {...buttonProps}
        >
          {label}
        </Button>
      ) : (
        Button
      )}
      <Popover
        placement={placement}
        className={classNames(
          className,
          width && `w-${width}`,
          'p-1 overflow-y-auto bg-white rounded shadow-lg ring-1 ring-black ring-opacity-5 entering:animate-in entering:fade-in entering:zoom-in-95 exiting:animate-out exiting:fade-out exiting:zoom-out-95 fill-mode-forwards'
        )}
      >
        {children}
      </Popover>
    </DialogTrigger>
  );
};

export default Dropdown;
