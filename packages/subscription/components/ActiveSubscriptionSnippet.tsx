'use client';

import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Button, DropdownButton, Progressbar, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { Snippet } from '#/src/components/Snippet';
import { initChurnkey } from '#/src/libs/churnkey/initChurnkey';
import { useUser } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { ActiveSubscriptionHeader } from './ActiveSubscriptionHeader';
import { UpgradeButton } from './UpgradeButton';
import { STRIPE_MANAGE_SUBSCRIPTION_URL } from '../constants/stripe';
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
  const analytics = useAnalytics();
  const [user] = useUser();
  const [workspace] = useWorkspace();
  const { subscription, isLoading } = useSubscription();

  const invoiceDateStart = formatInvoiceDate(subscription?.invoiceDateStart);
  const invoiceDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd);
  const trialDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd, 'MMM d y');

  const [openUsageDetails, setOpenUsageDetails] = useState(false);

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

  const notEligibleToManageSubscription = !(
    STRIPE_MANAGE_SUBSCRIPTION_URL && subscription.subscriptionOwnerIsMe
  );

  return (
    <Snippet className='p-4' data-testid={'active-subscription-snippet'}>
      <div className='flex justify-between w-full gap-8 flex-col md:flex-row'>
        <div className='w-full md:w-1/2'>
          <div className='flex items-center gap-2'>
            {subscription?.status && subscription?.type ? (
              <ActiveSubscriptionHeader status={subscription.status} type={subscription.type} />
            ) : null}
          </div>

          <p className='text-xs text-gray-500 mt-1 mb-4'>{workspace?.name}</p>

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
                  {typeof subscription?.subscriptionCost === 'number'
                    ? formatValueFull(subscription?.subscriptionCost, FieldRenderFormat.USD)
                    : subscription?.subscriptionCost}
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
                  <div className='inline-block w-2 h-2 bg-primary-500 rounded-full' />{' '}
                  <span>
                    Current month spend :{' '}
                    {formatValueFull(subscription?.currentAdsSpent, FieldRenderFormat.USD)}
                  </span>
                </div>

                <div className='flex items-center text-xs gap-1'>
                  <div className='inline-block w-2 h-2 bg-neutral-200 rounded-full' />{' '}
                  <span>
                    Your monthly quota:{' '}
                    {formatValueFull(subscription.subscriptionCostLimit, FieldRenderFormat.USD)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className='flex flex-col gap-2 items-center justify-start md:max-w-60 md:pt-7'>
          <NavButton
            to={notEligibleToManageSubscription ? undefined : STRIPE_MANAGE_SUBSCRIPTION_URL}
            target={'_blank'}
            weight={'solid'}
            size={'xl'}
            color={'primary'}
            wFull
            data-testid={'see-invoices'}
            className='justify-center'
            isDisabled={notEligibleToManageSubscription}
            tip={
              notEligibleToManageSubscription
                ? 'Only the user who subscribed to Superads has access to these'
                : "You'll be redirected to Stripe.com"
            }
          >
            Manage payment and invoices
          </NavButton>

          {!subscription.cancelAtPeriodEnd ? (
            <Button
              weight={'outline'}
              size={'xl'}
              color={'neutral'}
              wFull
              data-testid={'cancel-subscription'}
              className='justify-center'
              isDisabled={notEligibleToManageSubscription}
              onClick={async () => {
                if (
                  notEligibleToManageSubscription ||
                  !user?.user?.id ||
                  !STRIPE_MANAGE_SUBSCRIPTION_URL
                ) {
                  return;
                }

                await initChurnkey(
                  subscription.stripeSubscriptionId,
                  subscription.stripeCustomerId
                );

                analytics.track('subscription.cancel.click', {
                  subscriptionId: subscription.id
                });
              }}
            >
              Cancel subscription
            </Button>
          ) : (
            <UpgradeButton
              weight={'outline'}
              size={'xl'}
              color={'neutral'}
              wFull
              className='justify-center min-w-40'
            />
          )}

          <span className='text-xs text-gray-500 text-center'>
            {notEligibleToManageSubscription
              ? 'Only the user who subscribed to Superads has access to these'
              : null}
          </span>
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
