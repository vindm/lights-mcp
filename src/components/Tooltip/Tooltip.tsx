import React from 'react';
import classNames from '#/src/utils/classNames';
import { Tooltip as BaseTooltip, ITooltip } from 'react-tooltip';

export type TooltipProps = ITooltip;

export const Tooltip: React.FC<TooltipProps> = ({ variant = 'dark', className, ...props }) => (
  <BaseTooltip
    delayShow={300}
    className={classNames(
      'rounded !p-3 !z-50 !text-sm !font-normal',
      {
        '!bg-white !shadow-2xl !text-black !opacity-100': variant === 'light'
      },
      className
    )}
    {...props}
  >
    {props.children}
  </BaseTooltip>
);
