'use client';

import React from 'react';
import { useIsSSR } from 'react-aria';
import { Skeleton } from '#/packages/ui';
import { Slider } from '#/packages/ui/src/components/Slider';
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
          <Slider
            value={value}
            setValue={setValue}
            prefilledValue={scaledSum}
            prefilledValueTip={
              'Your average ad spend is calculated based on the last 30 days of activity in the accounts connected to this workspace.'
            }
          />
        </Skeleton>

        <div className='flex justify-between w-full text-[11px] text-opacity-50'>
          <div>{` `}</div>
          <div>$25K</div>
          <div>$100K</div>
          <div>$150K</div>
          <div>$200K</div>
          <div>$250K</div>
          <div>$350K</div>
          <div>$500K</div>
          <div>{`>$1M`}</div>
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
