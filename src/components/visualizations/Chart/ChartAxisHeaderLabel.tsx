import React from 'react';
import { classNames, firstLetterUp } from '#/packages/ui';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const ChartAxisHeaderLabel: React.FC<{
  type?: AxisAssignmentGroup;
  top: number;
  label: React.ReactNode;
  align?: 'center' | 'side';
  className?: string;
}> = (props) => {
  const { type = 0, top, label, align, style = {}, className } = props;

  return (
    <div
      className={classNames(
        'flex flex-1 items-center py-1 pb-1.5 px-1 max-w-full',
        align === 'side'
          ? type === 0
            ? 'left-2'
            : 'right-2'
          : type === 0
            ? 'right-0 translate-x-1/2'
            : 'left-0 -translate-x-1/2',
        className
      )}
      style={style}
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
