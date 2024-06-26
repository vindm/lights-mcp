import React from 'react';
import {
  Checkbox as BasicCheckbox,
  CheckboxProps as BasicCheckboxProps
} from 'react-aria-components';
import { tv } from 'tailwind-variants';
import { classNames } from '../../utils';

export type CheckboxProps = BasicCheckboxProps & {
  color?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md';
  groupHover?: boolean;
  wrapperClassName?: string;
  tickClassName?: string;
  children?: string | React.ReactNode;
};

const checkStyles = tv({
  base: 'border rounded flex justify-center items-center text-white transition-all',
  variants: {
    size: {
      sm: 'w-4 h-4',
      md: 'w-5 h-5'
    },
    color: {
      primary: '',
      secondary: '',
      tertiary: ''
    },
    isSelected: {
      true: '',
      false: ''
    },
    isGroupHover: {
      true: '',
      false: ''
    },
    isDisabled: {
      true: 'pointer-events-none',
      false: 'cursor-pointer'
    }
  },
  compoundVariants: [
    {
      color: 'primary',
      isSelected: true,
      className: 'bg-primary-5 border-primary-5'
    },
    {
      color: 'primary',
      isSelected: false,
      className: 'bg-white hover:border-primary-5 group-hover/checkbox:border-primary-5'
    },
    {
      color: 'secondary',
      isSelected: true,
      className: 'bg-black border-black'
    },
    {
      color: 'secondary',
      isSelected: false,
      className: 'bg-white hover:border-black group-hover/checkbox:border-black'
    },
    {
      color: 'tertiary',
      isSelected: true,
      className: 'bg-black border-black'
    },
    {
      color: 'tertiary',
      isSelected: false,
      className: 'bg-neutral-1 border-black/10 hover:bg-neutral-2 group-hover/checkbox:bg-neutral-2'
    }
  ]
});

export const Checkbox: React.FC<CheckboxProps> = (props) => {
  const {
    wrapperClassName,
    tickClassName,
    color = 'secondary',
    size = 'md',
    groupHover = Boolean(props.children),
    ...rest
  } = props;

  return (
    <BasicCheckbox {...rest}>
      {({ isSelected, isDisabled }) => {
        return (
          <div
            className={classNames(
              ' flex items-center gap-x-1.5',
              props.isDisabled ? 'opacity-50' : 'cursor-pointer',
              groupHover ? 'group/checkbox' : '',
              wrapperClassName
            )}
          >
            <div
              className={classNames(
                checkStyles({
                  size,
                  color,
                  isSelected,
                  isDisabled
                }),
                tickClassName
              )}
            >
              {isSelected ? (
                <svg
                  className={classNames('fill-white', {
                    'w-2 h-2': size === 'sm',
                    'w-3 h-3': size === 'md'
                  })}
                  viewBox='0 0 20 20'
                >
                  <path d='M0 11l2-2 5 5L18 3l2 2L7 18z' />
                </svg>
              ) : null}
            </div>

            {typeof props.children === 'string' ? (
              <span
                className={classNames('font-medium', {
                  'text-xs': size === 'sm',
                  'text-sm': size === 'md'
                })}
              >
                {props.children}
              </span>
            ) : (
              props.children
            )}
          </div>
        );
      }}
    </BasicCheckbox>
  );
};
