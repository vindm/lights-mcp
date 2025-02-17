import React, { memo } from 'react';
import { classNames, firstLetterUp } from '#/packages/ui';
import { AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

export const ChartAxisHeaderLabel: React.FC<{
  type?: AxisAssignmentGroup;
  children: React.ReactNode;
  align?: 'center' | 'side';
  className?: string;
  style?: HTMLDivElement['style'];
}> = memo((props) => {
  const { type = 0, align, style = {}, children, className } = props;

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
      {typeof children === 'string' ? (
        <span className={'text-gray-600 text-[10px] font-normal whitespace-nowrap'}>
          {children.split(' ').map(firstLetterUp).join(' ')}
        </span>
      ) : (
        children
      )}
    </div>
  );
});
