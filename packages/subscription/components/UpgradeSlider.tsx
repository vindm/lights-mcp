'use client';

import React, { CSSProperties } from 'react';
import { useIsSSR } from 'react-aria';
import { Skeleton, Tooltip, classNames } from '#/packages/ui';
import styles from './upgrade.module.css';
import { UpgradeNumberFlow } from './UpgradeNumberFlow';
import { UpgradeSliderButton } from './UpgradeSliderButton';
import { usePriceRange } from '../hooks/usePriceRange';

export const UpgradeSlider: React.FC = () => {
  const { value, setValue, price, monthlyAdSpend, isLoading, sum, scaledSum } = usePriceRange();
  const isSSR = useIsSSR();

  if (isSSR) {
    return null;
  }

  return (
    <div>
      <div className='mt-4 text-dark-900'>
        <Skeleton active={isLoading} wFull height='16px'>
          <div className='relative'>
            <input
              max={100}
              step={1}
              min={0}
              onChange={(e) => setValue(Number(e.target.value))}
              value={value}
              type='range'
              className={classNames(
                styles.price__range,
                'h-[9px] appearance-none outline-none border-none w-full  rounded-full bg-gradient-to-r from-secondary-500 to-neutral-300'
              )}
              style={
                {
                  '--tw-gradient-to-position': `${value}%`,
                  '--tw-gradient-from-position': `${value}%`
                } as CSSProperties
              }
            />

            <div
              className='h-[9px] absolute bottom-0 top-0 m-auto left-0 translate-y-px rounded-l-full'
              style={{ width: `${scaledSum}%` }}
              data-tooltip-id={'price-range-tooltip'}
            />

            <Tooltip
              className='text-xs'
              id={'price-range-tooltip'}
              positionStrategy={'fixed'}
              place={'top'}
            >
              Your average ad spend is calculated based on the last 30 days of activity in the
              accounts connected to this workspace.
            </Tooltip>
          </div>
        </Skeleton>

        <div className='flex justify-between w-full text-[11px] text-opacity-50'>
          <div>$0</div>
          <div>$250K</div>
          <div>$1M</div>
          <div>$2M</div>
          <div>$3M</div>
          <div>{` `}</div>
        </div>
      </div>

      <div className='flex text-[11px] text-opacity-50 justify-between w-full mt-3 mb-1'>
        <span>Monthly ad spend:</span>
        <Skeleton active={isLoading} width={'50px'}>
          <UpgradeNumberFlow
            value={monthlyAdSpend}
            short
            fractionDigits={
              typeof monthlyAdSpend === 'number' ? (monthlyAdSpend > 1000000 ? 1 : 0) : undefined
            }
          />
        </Skeleton>
      </div>

      <div className='flex text-[11px] text-opacity-50 justify-between w-full'>
        <span>Subscription:</span>
        <Skeleton active={isLoading} width={'40px'}>
          <UpgradeNumberFlow value={price} />
        </Skeleton>
      </div>

      {sum !== undefined ? <UpgradeSliderButton sum={sum} isLoading={isLoading} /> : null}
    </div>
  );
};
