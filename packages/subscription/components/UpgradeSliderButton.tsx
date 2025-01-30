/* eslint-disable no-irregular-whitespace */
'use client';

import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { Button, Skeleton, Tooltip } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { useCheckout } from '../hooks/useCheckout';
import { useShyCheckout } from '../hooks/useShyCheckout';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriberStatus } from '../types/Checkout';
import { getScaledValue } from '../utils/getScaledValue';

export const UpgradeSliderButton: React.FC<{ sum: number; isLoading?: boolean }> = ({
  sum,
  isLoading: isLoadingSpend
}) => {
  const pathname = usePathname();
  const { checkoutURL, isLoadingCheckoutURL } = useCheckout();
  const { subscription } = useSubscription();
  const { shyLoading, handleClick } = useShyCheckout();
  const estimatedPrice = getScaledValue(sum).price;

  const isLoading = isLoadingSpend || isLoadingCheckoutURL;

  if (pathname !== '/settings/upgrade') {
    return null;
  }

  return (
    <>
      <div className='w-full h-px bg-black/10 mb-6 mt-7' />

      <div className='flex gap-2 justify-between'>
        <div className='flex flex-col'>
          <span className='inline leading-4'>
            <span className='text-[11px] text-dark-900'>Last 30 days ad spend</span>
            <InformationCircleIcon
              data-tooltip-id={`your-avg-monthly-ad-spend`}
              className={'w-3.5 h-3.5 ml-0.5 mt-0.5 inline text-black/80 hover:text-black/100'}
            />
          </span>
          <Tooltip id={`your-avg-monthly-ad-spend`} place={'right'} positionStrategy={'fixed'}>
            Your average ad spend is calculated based on the last 30 days of activity in the
            accounts connected to this workspace.
          </Tooltip>

          <Skeleton active={isLoading} width={'50px'}>
            <span className='text-lg font-normal'>
              {formatValueShort(sum, FieldRenderFormat.USD)}
            </span>
          </Skeleton>
        </div>

        <div className='flex flex-col'>
          <span className='inline leading-4'>
            <span className='text-[11px] text-dark-900'>Estimated subscription</span>
          </span>

          <Skeleton active={isLoading} width={'90px'}>
            <span className='text-lg font-normal'>
              {typeof estimatedPrice === 'number'
                ? `${formatValueShort(estimatedPrice, FieldRenderFormat.USD)}/month`
                : estimatedPrice}
            </span>
          </Skeleton>
        </div>
      </div>

      <div className='flex flex-col gap-3 items-center mt-4'>
        <Button
          wFull
          color={'primary'}
          weight={'solid'}
          size={'lg'}
          className={'justify-center'}
          isLoading={shyLoading}
          onClick={handleClick}
        >
          {subscription?.status === SubscriberStatus.CANCELLED
            ? 'Upgrade now'
            : 'Start 30-day free trial'}
        </Button>

        <span className={'text-xs text-dark-900'}>with a free 1-month trial</span>
      </div>
    </>
  );
};
