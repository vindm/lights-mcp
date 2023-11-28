import React from 'react';
import { Button, Input, InputProps } from 'react-aria-components';
import { mergeRefs } from 'react-merge-refs';
import classNames from 'classnames';
import { XMarkIcon } from '@heroicons/react/24/outline';

export type TextInputProps = Omit<InputProps, 'size'> & {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  color?: 'neutral';
  withClose?: boolean;
  icon?: React.FC<{ className?: string }>;
};

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>((props, ref) => {
  const { size, color, width, withClose, icon: Icon, ...rest } = props;

  const localRef = React.useRef<HTMLInputElement>();

  return (
    <div className={classNames('relative', `w-[${width}]`)}>
      {Icon ? (
        <Icon
          className={classNames('absolute top-1/2 -translate-y-1/2', {
            'w-4 h-4 left-2 text-gray-500': size === 'small'
          })}
        />
      ) : null}

      <Input
        ref={mergeRefs([ref, localRef])}
        {...rest}
        className={classNames(
          rest.className,
          'rounded w-full appearance-none focus:outline-none focus:border-primary-5 focus:shadow-outline transition ease-in-out duration-150',
          { 'leading-4 py-1.5 px-2 text-sm': size === 'small' },
          { 'pr-6': withClose && size === 'small' },
          { 'pl-7': Icon && size === 'small' },
          { 'bg-gray-50 border border-gray-200 text-gray-700': color === 'neutral' }
        )}
      />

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
          className={classNames('absolute top-1/2 -translate-y-1/2', {
            'right-2': size === 'small'
          })}
        >
          <XMarkIcon
            className={classNames('text-gray-500 hover:text-gray-900', {
              'w-4 h-4': size === 'small'
            })}
          />
        </Button>
      ) : null}
    </div>
  );
});
