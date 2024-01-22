import React from 'react';
import {
  Checkbox as BasicCheckbox,
  CheckboxProps as BasicCheckboxProps
} from 'react-aria-components';
import { classNames } from '../../utils';

export type CheckboxProps = BasicCheckboxProps & {
  color?: 'primary' | 'secondary';
  size?: 'md';
  groupHover?: boolean;
};
export const Checkbox: React.FC<CheckboxProps> = (props) => {
  const { className, color = 'secondary', size = 'md', groupHover, ...rest } = props;

  return (
    <BasicCheckbox {...rest}>
      {({ isSelected, isDisabled }) => (
        <div
          className={classNames(
            isDisabled && 'pointer-events-none',
            'border rounded flex justify-center items-center text-white cursor-pointer transition',
            {
              'w-5 h-5': size === 'md'
            },
            {
              [isSelected
                ? 'bg-primary-5 border-primary-5'
                : [
                    'bg-white',
                    groupHover && !isDisabled ? 'group-hover:border-primary-5' : '',
                    !isDisabled ? 'hover:border-primary-5' : ''
                  ].join(' ')]: color === 'primary',
              [isSelected
                ? 'bg-black border-black'
                : [
                    'bg-white',
                    groupHover && !isDisabled ? 'group-hover:border-black' : '',
                    !isDisabled ? 'hover:border-black' : ''
                  ].join(' ')]: color === 'secondary'
            },
            className
          )}
        >
          {isSelected ? (
            <svg
              className={classNames('fill-white', {
                'w-3 h-3': size === 'md'
              })}
              viewBox='0 0 20 20'
            >
              <path d='M0 11l2-2 5 5L18 3l2 2L7 18z' />
            </svg>
          ) : null}
        </div>
      )}
    </BasicCheckbox>
  );
};
