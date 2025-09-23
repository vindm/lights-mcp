'use client';
import { XMarkIcon } from '@heroicons/react/24/outline';
import React, { forwardRef, useEffect, useRef } from 'react';
import { Button, Input, InputProps } from 'react-aria-components';
import { mergeRefs } from 'react-merge-refs';
import { normalizeSize } from '#/packages/ui';
import { UiSize } from '../../types/UISize';
import { classNames } from '../../utils/classNames';
import { IconProps } from '../Icon';

export type TextInputProps = Omit<InputProps, 'size'> & {
  className?: string;
  side?: 'left' | 'middle' | 'right';
  size?: UiSize;
  color?: 'default' | 'neutral' | 'gray';
  invalid?: boolean;
  truncate?: boolean;
  withClose?: boolean;
  autoFocusDelay?: number;
  unit?: React.ReactNode;
  icon?: React.FC<{ className?: string }>;
  inputClassName?: string;
  iconProps?: IconProps['iconProps'];
  forceCrossPlatform?: boolean;
  Component?: React.ElementType;
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
  const {
    side,
    size: _size = 'medium',
    color = 'default',
    width,
    withClose,
    unit,
    icon: Icon,
    // invalid,
    truncate,
    disabled,
    autoFocusDelay,
    className,
    inputClassName,
    iconProps,
    forceCrossPlatform: _,
    Component = Input,
    ...rest
  } = props;

  const size = normalizeSize(_size);
  const localRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocusDelay) {
      const timeout = setTimeout(() => {
        localRef.current?.focus();
      }, autoFocusDelay);

      return () => clearTimeout(timeout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localRef.current, autoFocusDelay]);

  return (
    <div className={classNames('relative', width ? `w-[${width}]` : '', className)}>
      <Component
        ref={mergeRefs([ref, localRef])}
        disabled={disabled}
        {...rest}
        className={classNames(
          'w-full bg-white appearance-none focus:outline-[0] focus:ring-1 focus:ring-inset focus:ring-primary-500 focus:border-primary-500 transition-all ease-in-out duration-150',
          {
            rounded: !side,
            'rounded-l': side === 'left',
            'rounded-r': side === 'right'
          },
          { 'leading-4 h-7 px-2 text-xs': size === 'xs' },
          { 'leading-4 py-[5px] px-2 text-sm': size === 'sm' },
          { 'leading-4 py-[7px] px-3 text-md sm:text-sm sm:leading-6': size === 'md' },
          { 'pr-6': withClose && (size === 'sm' || size === 'xs') },
          { 'pl-8': Icon && (size === 'sm' || size === 'xs') },
          {
            'bg-neutral-300 hover:bg-neutral-400 focus:bg-neutral-300 border border-neutral-300 dark:bg-gray-100 dark:border-gray-100 text-gray-750 placeholder:text-gray-600':
              color === 'neutral'
          },
          {
            'bg-gray-100 hover:bg-gray-200 focus:bg-gray-100 border border-gray-100 dark:bg-gray-100 dark:border-gray-100 text-gray-750 placeholder:text-gray-700':
              color === 'gray'
          },
          {
            'border border-neutral-300 hover:border-neutral-400 text-gray-750 placeholder:text-gray-500':
              color === 'default'
          },
          {
            'bg-neutral-400 opacity-50': Boolean(disabled)
          },
          {
            'bg-neutral-200/50 text-black': Boolean(disabled) && color === 'default'
          },
          { truncate },
          inputClassName
        )}
      />
      {Icon ? (
        <Icon
          {...iconProps}
          className={classNames(
            'absolute z-10 top-1/2 -translate-y-1/2 w-4 h-4 left-2 mx-px text-gray-500',
            ...(iconProps?.className ? [iconProps.className] : [])
          )}
        />
      ) : null}

      {withClose && rest.value ? (
        <Button
          onPress={() => {
            rest.onChange?.({
              target: {
                ...localRef.current,
                value: ''
              }
            });
            localRef.current?.focus();
          }}
          className={classNames('absolute top-1/2 right-1.5 -translate-y-1/2', {
            'right-2': size === 'sm'
          })}
        >
          <XMarkIcon className={classNames('text-gray-500 hover:text-gray-900 w-4 h-4')} />
        </Button>
      ) : null}

      {unit ? (
        <span
          className={classNames('absolute top-1/2 -translate-y-1/2 text-gray-700 font-mono', {
            'right-2 text-xs': size === 'sm' || size === 'xs'
          })}
        >
          {unit}
        </span>
      ) : null}
    </div>
  );
});
