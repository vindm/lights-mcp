import React from 'react';
import classNames from '#/src/utils/classNames';
import {
  Checkbox as BasicCheckbox,
  CheckboxProps as BasicCheckboxProps
} from 'react-aria-components';

export type CheckboxProps = BasicCheckboxProps & {
  color?: string;
};
export const Checkbox: React.FC<CheckboxProps> = ({ color = 'primary-5', ...props }) => {
  return (
    <BasicCheckbox {...props}>
      {({ isSelected, isDisabled }) => (
        <div
          className={classNames(
            isSelected ? `bg-${color} border-${color}` : 'bg-white hover:border-primary-5',
            isDisabled && 'pointer-events-none',
            'w-5 h-5 border rounded flex justify-center items-center text-white cursor-pointer transition'
          )}
        >
          {isSelected ? (
            <svg className='fill-white w-3 h-3' viewBox='0 0 20 20'>
              <path d='M0 11l2-2 5 5L18 3l2 2L7 18z' />
            </svg>
          ) : null}
        </div>
      )}
    </BasicCheckbox>
  );
};
