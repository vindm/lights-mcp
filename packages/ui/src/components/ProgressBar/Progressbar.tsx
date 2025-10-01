import React from 'react';
import { classNames } from '../../utils/classNames';
import { ControlTooltipProps } from '../Button/types';
import { Tooltip, useToolTip } from '../Tooltip';

export interface ProgressbarProps {
  percentage: number;
  className?: string;
  disablePulse?: boolean;
  fake?: boolean;
  tip?: React.ReactNode | Partial<ControlTooltipProps>;
  tipProps?: Partial<ControlTooltipProps>;
}

export const Progressbar: React.FC<ProgressbarProps> = (props) => {
  const { tip, tipProps, percentage } = props;
  const tooltip = useToolTip(tip, tipProps);

  return (
    <>
      <div
        data-tooltip-id={tooltip?.id}
        className={classNames(
          'bg-neutral-200 rounded-full h-3 sticky top-10 z-10',
          props.className
        )}
      >
        {percentage >= 0 ? (
          <div
            className={classNames(
              'h-full bg-primary-500 text-xs font-medium text-center p-0.5 leading-none transition-all duration-200 ease-out rounded-full',
              percentage !== 100 && !props.disablePulse ? 'animate-pulse' : ''
            )}
            style={{ width: `${percentage}%`, minWidth: '2px' }}
          />
        ) : null}
      </div>

      {tooltip ? <Tooltip {...tooltip}>{tooltip.content}</Tooltip> : null}
    </>
  );
};
