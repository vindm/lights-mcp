'use client';

import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { format, subDays } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { DropdownButton, Progressbar, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { Snippet } from '#/src/components/List/Snippet';
import { NavButton } from '#/src/components/NavButton';
import { ActiveSubscriptionHeader } from './ActiveSubscriptionHeader';
import { STRIPE_MANAGE_SUBSCRIPTION_URL } from '../constants/stripe';
import { usePreviousMonthSpend } from '../hooks/usePreviousMonthSpend';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriberStatus } from '../types/Checkout';

const formatInvoiceDate = (date?: string, formatMask = 'MMM d') => {
  if (!date) {
    return undefined;
  }

  return format(new Date(Number(date) * 1000), formatMask);
};

export const ActiveSubscriptionSnippet = () => {
  const router = useRouter();
  const { subscription, isLoading } = useSubscription();

  const invoiceDateStart = formatInvoiceDate(subscription?.invoiceDateStart);
  const invoiceDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd);
  const trialDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd, 'MMM d y');

  const [openUsageDetails, setOpenUsageDetails] = useState(false);

  const previousMonthSpend = usePreviousMonthSpend({
    invoiceDateStart: subscription?.invoiceDateStart
  });

  useEffect(() => {
    if (!isLoading && !subscription?.paid) {
      router.push('/settings/upgrade');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscription]);

  if (isLoading) {
    return <ActiveSubscriptionSnippetSkeleton />;
  }

  if (!subscription) {
    return null;
  }

  const currentAdsSpentPercentage = subscription.subscriptionCostLimit
    ? Math.round((100 * subscription?.currentAdsSpent) / subscription.subscriptionCostLimit)
    : undefined;

  return (
    <Snippet className='p-4' data-testid={'active-subscription-snippet'}>
      <div className='flex items-center gap-2'>
        {subscription?.status && subscription?.type ? (
          <ActiveSubscriptionHeader status={subscription.status} type={subscription.type} />
        ) : null}
      </div>

      <div className='flex justify-between w-full gap-8 mt-4 flex-col sm:flex-row'>
        <div className='w-full md:w-1/2'>
          {subscription?.currentAdsSpent !== undefined &&
          subscription?.subscriptionCostLimit &&
          currentAdsSpentPercentage !== undefined ? (
            <Progressbar
              className='flex-1'
              percentage={currentAdsSpentPercentage}
              disablePulse
              tip={`You have spent ${currentAdsSpentPercentage}% out of quota`}
            />
          ) : null}

          <div className='justify-between flex mt-1.5'>
            {invoiceDateStart && invoiceDateEnd ? (
              <span className='text-xs text-gray-500'>
                From {invoiceDateStart} to {invoiceDateEnd}
              </span>
            ) : null}

            {subscription.cancelAtPeriodEnd ? (
              <span className='text-gray-500 text-xs'>Expires on {invoiceDateEnd}</span>
            ) : null}
          </div>

          <div className='flex my-4 gap-4'>
            <div className='flex flex-col gap-1'>
              <span className='text-xs font-medium'>Current month spend:</span>
              <div className='h-6 flex items-center'>
                <span className='text-sm font-medium'>
                  {formatValueFull(subscription?.currentAdsSpent, FieldRenderFormat.USD)}
                </span>
              </div>
            </div>

            <div className='flex flex-col gap-1'>
              <span className='text-xs font-medium'>Subscription cost:</span>
              <div className='h-6 flex items-center'>
                <span
                  className={classNames(
                    'text-sm font-medium',
                    subscription.status === SubscriberStatus.TRIALING && 'line-through'
                  )}
                >
                  {formatValueFull(subscription?.subscriptionCost, FieldRenderFormat.USD)}
                </span>

                {subscription.status === SubscriberStatus.TRIALING ? (
                  <>
                    <InformationCircleIcon
                      data-tooltip-id={`subscription-cost-trial`}
                      className={'w-4 h-4 text-gray-400 hover:text-gray-500 inline-block ml-1'}
                    />
                    <Tooltip
                      id={`subscription-cost-trial`}
                      place={'right'}
                      positionStrategy={'fixed'}
                      className={'text-center text-xs'}
                    >
                      You won't be charged this month.
                      <br />
                      Your free trial ends on {trialDateEnd}.
                    </Tooltip>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          <div>
            <DropdownButton
              withChevron
              weight={'inline'}
              className={'font-normal text-xs text-gray-500'}
              onClick={() => setOpenUsageDetails((open) => !open)}
              isOpen={openUsageDetails}
            >
              Expand usage details
            </DropdownButton>

            {openUsageDetails ? (
              <div className='mt-2 flex flex-col gap-2'>
                <div className='flex items-center text-xs gap-1'>
                  <div className='inline-block w-2 h-2 bg-primary-5 rounded-full' />{' '}
                  <span>
                    Current month spend{' '}
                    <span className='text-gray-500'>
                      ({invoiceDateStart} to {invoiceDateEnd})
                    </span>
                    : {formatValueFull(subscription?.currentAdsSpent, FieldRenderFormat.USD)}
                  </span>
                </div>

                {subscription?.invoiceDateStart && (
                  <div className='flex items-center text-xs gap-1'>
                    <div className='inline-block w-2 h-2 bg-primary-3 rounded-full' />{' '}
                    <span>
                      Last month spend{' '}
                      <span className='text-gray-500'>
                        (
                        {format(
                          subDays(new Date(Number(subscription?.invoiceDateStart) * 1000), 30),
                          'MMM d'
                        )}{' '}
                        to {invoiceDateStart})
                      </span>
                      : {formatValueFull(previousMonthSpend.sum, FieldRenderFormat.USD)}
                    </span>
                  </div>
                )}

                <div className='flex items-center text-xs gap-1'>
                  <div className='inline-block w-2 h-2 bg-neutral-2 rounded-full' />{' '}
                  <span>
                    Your monthly limit:{' '}
                    {formatValueFull(subscription.subscriptionCostLimit, FieldRenderFormat.USD)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className='flex flex-col gap-2 items-center justify-start'>
          {STRIPE_MANAGE_SUBSCRIPTION_URL ? (
            <>
              <NavButton
                to={STRIPE_MANAGE_SUBSCRIPTION_URL}
                target={'_blank'}
                weight={'solid'}
                size={'xl'}
                color={'secondary'}
                wFull
                data-testid={'manage-payment-method'}
                className='justify-center'
              >
                Manage subscription
              </NavButton>
              <NavButton
                to={STRIPE_MANAGE_SUBSCRIPTION_URL}
                target={'_blank'}
                size={'xl'}
                color={'secondary'}
                weight={'outline'}
                wFull
                data-testid={'see-invoices'}
                className='justify-center'
              >
                See invoices
              </NavButton>
              <span className='text-xs text-gray-500'>You'll be redirected to Stripe.com</span>
            </>
          ) : null}
        </div>
      </div>
    </Snippet>
  );
};

const ActiveSubscriptionSnippetSkeleton = () => (
  <Snippet className='p-4'>
    <Skeleton width='20%' height='18px'></Skeleton>
    <div className='flex justify-between w-full gap-8 mt-4'>
      <div className='flex flex-col gap-3 w-full'>
        <Skeleton width='50%' height='18px'></Skeleton>
        <Skeleton width='10%' height='10px'></Skeleton>

        <div className='flex gap-4 my-2'>
          <Skeleton width='15%' height='40px'></Skeleton>
          <Skeleton width='15%' height='40px'></Skeleton>
        </div>

        <Skeleton width='20%' height='10px'></Skeleton>
      </div>

      <div className='flex flex-col gap-3 w-1/3 items-center'>
        <Skeleton width='100%' height='32px'></Skeleton>
        <Skeleton width='100%' height='32px'></Skeleton>
        <Skeleton width='90%' height='12px'></Skeleton>
      </div>
    </div>
  </Snippet>
);
