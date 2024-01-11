import React from 'react';
import { classNames } from '../../utils/classNames';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';
import { Button, ButtonProps } from '../Button';

export type DropdownButtonProps = ButtonProps & {
  withChevron?: boolean;
  isDisabled?: boolean;
  isOpen?: boolean;
  className?: string;
  onClick?: () => void;
  onOpen?: (isOpen: boolean) => void;
  ToggleIcon?: React.FC<any>;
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
    ToggleIcon,
    ...rest
  } = props;

  const ChevronIconComponent =
    ToggleIcon ||
    (withChevron
      ? (props) => (
          <ChevronDownIcon className={classNames(props.className, isOpen ? 'rotate-180' : null)} />
        )
      : null);

  const withToggleIcon = !isDisabled && !isStatic && ChevronIconComponent;

  return (
    <Button
      size={size}
      color={color}
      isActive={Boolean(isOpen)}
      isStatic={Boolean(isStatic)}
      isDisabled={Boolean(isDisabled)}
      className={className}
      {...rest}
    >
      {children || withToggleIcon ? (
        <div className={'flex flex-1 items-center justify-between max-w-full'}>
          {children}
          {withToggleIcon && (
            <ChevronIconComponent
              className={getChevronStyle({ size, color, isOpen })}
              aria-hidden='true'
            />
          )}
        </div>
      ) : null}
    </Button>
  );
};
const getChevronStyle = (props) => {
  const { size = 'md', color, isOpen } = props;

  // @fixme
  return classNames(
    'shrink-0 ml-1 -mr-1 transition',
    { xs: 'h-4 w-4', md: 'h-4 w-4', sm: 'h-4 w-4' }[size],
    { tertiary: isOpen ? 'text-white' : 'text-gray-500' }[color] ||
      (isOpen ? 'text-black' : 'text-gray-500')
  );
};
