import classNames from 'classnames';
import React from 'react';
import { firstLetterUp } from '#/packages/ui/src/utils/firstLetterUp';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const AxisHeader: React.FC<{
  type?: AxisAssignmentGroup;
  top: number;
  label: React.ReactNode;
  align?: 'center' | 'side';
}> = (props) => {
  const { type = 0, top, label, align, className } = props;

  return (
    <div
      className={classNames(
        className,
        'absolute z-10 top-0 flex items-center pb-1.5 pl-2',
        align === 'side'
          ? type === 0
            ? 'left-1'
            : 'right-1'
          : type === 0
            ? 'right-0 translate-x-1/2'
            : 'left-0 -translate-x-1/2'
      )}
      style={{ height: `${top}px` }}
    >
      {typeof label === 'string' ? (
        <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>
          {label.split(' ').map(firstLetterUp).join(' ')}
        </span>
      ) : (
        label
      )}
    </div>
  );
};
