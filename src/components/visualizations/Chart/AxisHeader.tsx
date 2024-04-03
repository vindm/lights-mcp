import classNames from 'classnames';
import React from 'react';
import { YAxisType } from '#/src/types/AdBreakdownChartSettingsModel';

export const AxisHeader: React.FC<{
  type?: YAxisType;
  top: number;
  label: React.ReactNode;
  align?: 'center' | 'side';
}> = (props) => {
  const { type = YAxisType.LEFT, top, label, align } = props;

  return (
    <div
      className={classNames(
        'absolute z-10 top-0 flex items-center pb-1.5',
        align === 'side'
          ? type === YAxisType.LEFT
            ? 'left-1'
            : 'right-1'
          : type === YAxisType.LEFT
            ? 'right-0 translate-x-1/2'
            : 'left-0 -translate-x-1/2'
      )}
      style={{ height: `${top}px` }}
    >
      {typeof label === 'string' ? (
        <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>{label}</span>
      ) : (
        label
      )}
    </div>
  );
};
