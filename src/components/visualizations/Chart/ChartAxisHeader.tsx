import React from 'react';
import { classNames, firstLetterUp } from '#/packages/ui';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const ChartAxisHeader: React.FC<{
  type?: AxisAssignmentGroup;
  top: number;
  label: React.ReactNode;
  align?: 'center' | 'side';
}> = (props) => {
  const { type = 0, top, label, align, style = {}, className } = props;

  return (
    <div
      className={classNames(
        'absolute z-10 top-0 flex items-center pb-1.5 pl-2',
        align === 'side'
          ? type === 0
            ? 'left-1'
            : 'right-1'
          : type === 0
            ? 'right-0 translate-x-1/2'
            : 'left-0 -translate-x-1/2',
        className
      )}
      style={{ height: `${top}px`, ...style }}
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
