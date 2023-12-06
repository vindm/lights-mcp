import React from 'react';
import classNames from 'classnames';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';
import Button, { ButtonProps } from '#/src/components/Button';

export type DropdownButtonProps = ButtonProps & {
  withChevron?: boolean;
  isDisabled?: boolean;
  isOpen?: boolean;
  className?: string;
  onClick?: () => void;
  onOpen?: (isOpen: boolean) => void;
  children: React.ReactNode;
};

export const DropdownButton: React.FC<DropdownButtonProps> = (props) => {
  const {
    size = 'md',
    color,
    withChevron,
    className,
    isOpen,
    isStatic,
    isDisabled,
    children,
    ...rest
  } = props;

  const ChevronIconComponent = isOpen ? ChevronUpIcon : ChevronDownIcon;

  return (
    <Button
      size={size}
      color={color}
      isActive={Boolean(isOpen)}
      isStatic={Boolean(isStatic)}
      isDisabled={Boolean(isDisabled)}
      className={classNames(className, 'px')}
      justify={'between'}
      {...rest}
    >
      {children}
      {!isDisabled && !isStatic && withChevron && (
        <ChevronIconComponent
          className={getChevronStyle({ size, color, isOpen })}
          aria-hidden='true'
        />
      )}
    </Button>
  );
};
const getChevronStyle = (props) => {
  const { size = 'md', color, isOpen } = props;

  // @fixme
  return classNames(
    'ml-1 shrink-0',
    { xs: 'h-4 w-4', md: 'h-4 w-4', sm: 'h-4 w-4' }[size],
    { tertiary: isOpen ? 'text-white' : 'text-gray-500' }[color] ||
      (isOpen ? 'text-black' : 'text-gray-500')
  );
};
