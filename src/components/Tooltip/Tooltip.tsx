import React from 'react';
import classNames from 'classnames';
import { Tooltip as BaseTooltip, ITooltip } from 'react-tooltip';

export type TooltipProps = ITooltip;

export const Tooltip: React.FC<TooltipProps> = ({ variant = 'dark', className, ...props }) => (
  <BaseTooltip
    delayShow={300}
    className={classNames(
      'rounded text-md !p-3 !font-normal !z-30',
      {
        '!bg-white !shadow-2xl !text-black !opacity-100': variant === 'light'
      },
      className
    )}
    {...props}
  />
);
