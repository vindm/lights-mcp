import React from 'react';
import { Checkbox as BasicCheckbox, CheckboxProps } from 'react-aria-components';
import classNames from 'classnames';

export const RowCheckbox: React.FC<CheckboxProps> = (props) => (
  <BasicCheckbox {...props}>
    {({ isSelected }) => (
      <div
        className={classNames(
          'w-5 h-5 border rounded flex justify-center items-center text-white cursor-pointer',
          isSelected ? 'bg-primary-5 border-primary-5' : 'border-neutral-2'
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
