import { CSSProperties } from 'react';
import { Tooltip, classNames, useToolTip } from '#/packages/ui';
import styles from './styles.module.css';
import { ControlTooltipProps } from '../Button/types';

interface SliderProps {
  value: number;
  setValue: (value: number) => void;
  prefilledValue?: number;
  max?: number;
  min?: number;
  isDisabled?: boolean;
  tip?: React.ReactNode | Partial<ControlTooltipProps>;
  tipProps?: Partial<ControlTooltipProps>;
  prefilledValueTip?: React.ReactNode | Partial<ControlTooltipProps>;
  prefilledValueTipProps?: Partial<ControlTooltipProps>;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  setValue,
  prefilledValue,
  max = 100,
  min = 0,
  isDisabled,
  tip,
  tipProps,
  prefilledValueTip,
  prefilledValueTipProps,
  ...rest
}) => {
  const gradientPosition = `${(value - min) * (100 / (max - min))}%`;
  const tooltip = useToolTip(tip, tipProps);
  const prefilledValueTooltip = useToolTip(prefilledValueTip, prefilledValueTipProps);

  return (
    <div className='relative'>
      <input
        disabled={isDisabled}
        data-tooltip-id={tooltip?.id}
        max={max}
        step={1}
        min={min}
        onChange={(e) => setValue(Number(e.target.value))}
        value={value}
        type='range'
        className={classNames(
          styles.price__range,
          'h-[9px] appearance-none outline-none border-none w-full  rounded-full bg-gradient-to-r from-secondary-500 to-neutral-300',
          isDisabled && 'cursor-no cursor-not-allowed from-gray-300 to-gray-200',
          isDisabled && styles.disabled_price__range
        )}
        style={
          {
            '--tw-gradient-to-position': gradientPosition,
            '--tw-gradient-from-position': gradientPosition
          } as CSSProperties
        }
        {...rest}
      />

      {tooltip ? <Tooltip {...tooltip}>{tooltip.content}</Tooltip> : null}

      {prefilledValue ? (
        <>
          <div
            className='h-[9px] absolute bottom-0 top-0 m-auto bg-secondary-600 left-0 translate-y-px rounded-l-full'
            style={{ width: `${prefilledValue}%` }}
            data-tooltip-id={prefilledValueTooltip?.id}
          />

          <Tooltip {...prefilledValueTooltip}>{prefilledValueTooltip?.content}</Tooltip>
        </>
      ) : null}
    </div>
  );
};
