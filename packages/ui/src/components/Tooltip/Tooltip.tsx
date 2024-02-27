import React from 'react';
import { Tooltip as BaseTooltip, ITooltip } from 'react-tooltip';
import { classNames } from '../../utils/classNames';

export type TooltipProps = ITooltip;

export const Tooltip: React.FC<TooltipProps> = ({ variant = 'dark', className, ...props }) => (
  <BaseTooltip
    delayShow={300}
    className={classNames(
      'rounded !p-3 !z-50 !text-sm !font-normal max-w-lg',
      {
        '!bg-white !shadow-2xl !text-black !opacity-100': variant === 'light'
      },
      className
    )}
    {...props}
  >
    {typeof props.children === 'string' ? (
      <p className={'max-w-full whitespace-break-spaces text-start'}>{props.children}</p>
    ) : (
      props.children
    )}
  </BaseTooltip>
);
