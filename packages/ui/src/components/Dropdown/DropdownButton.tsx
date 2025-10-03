import { ChevronDownIcon } from '@heroicons/react/20/solid';
import React, { useMemo } from 'react';
import { classNames } from '../../utils/classNames';
import { Button, ButtonProps } from '../Button';

export type DropdownButtonProps = ButtonProps & {
  className?: string;
  isDisabled?: boolean;
  isOpen?: boolean;
  children: React.ReactNode;
  truncate?: boolean;
  withChevron?: boolean;
  ToggleIcon?: React.FC<any>;
  toggleIconProps?: ButtonProps['iconProps'];
  contentClassName?: string;
  onClick?: () => void;
  onOpen?: (isOpen: boolean) => void;
  'data-tooltip-id'?: string;
  'data-tooltip-content'?: string;
  'data-userflow-id'?: string;
  'data-test-id'?: string;
};

export const DropdownButton = React.forwardRef<HTMLButtonElement, DropdownButtonProps>(
  (props, ref) => {
    const {
      size = 'md',
      color,
      withChevron,
      isOpen,
      isActive = isOpen,
      isStatic,
      isDisabled,
      children,
      ToggleIcon,
      truncate = true,
      iconProps,
      toggleIconProps,
      contentClassName,
      ...rest
    } = props;

    const ChevronIconComponent = useMemo(
      () =>
        ToggleIcon ||
        (withChevron
          ? ({ className, ...rest }: { className?: string; [key: string]: any }) => (
              <ChevronDownIcon className={classNames(className)} {...rest} />
            )
          : null),
      [ToggleIcon, withChevron]
    );

    const withToggleIcon = !isDisabled && !isStatic && ChevronIconComponent;

    const finalIconProps = useMemo(
      () => ({
        ...iconProps,
        className: classNames(
          iconProps?.className,
          'transition-all',
          !isActive
            ? {
                'text-gray-500 group-hover/dropdown:text-gray-600 group-hover/button:text-gray-600 group-focus-within:text-primary-700':
                  color === 'white'
              }
            : {
                'text-gray-400 group-hover/dropdown:text-gray-400 group-hover/button:text-gray-400':
                  color === 'white'
              }
        )
      }),
      [iconProps, color, isActive]
    );

    return (
      <Button
        ref={ref}
        size={size}
        color={color}
        isActive={Boolean(isOpen || isActive)}
        isStatic={Boolean(isStatic)}
        isDisabled={Boolean(isDisabled)}
        iconProps={finalIconProps}
        {...rest}
        className={classNames(rest.className, 'relative z-0')}
      >
        {children || withToggleIcon ? (
          <div
            className={classNames(
              'flex flex-1 items-center justify-between max-w-full',
              truncate && 'truncate',
              contentClassName
            )}
          >
            {children}
            {withToggleIcon && ChevronIconComponent && (
              <ChevronIconComponent
                {...(toggleIconProps || {})}
                className={classNames(
                  'shrink-0 transition toggle-icon',
                  isOpen
                    ? {
                        'text-gray-100':
                          color !== 'neutral' && color !== 'white' && rest.weight !== 'inline',
                        'rotate-180 toggle-icon-open': true
                      }
                    : isActive
                      ? 'text-gray-400 group-hover/dropdown:text-gray-200'
                      : 'text-gray-500 group-hover/dropdown:text-secondary-950',
                  'h-4 w-4 ml-2.5',
                  toggleIconProps?.className
                )}
                aria-hidden='true'
              />
            )}
          </div>
        ) : null}
      </Button>
    );
  }
);
