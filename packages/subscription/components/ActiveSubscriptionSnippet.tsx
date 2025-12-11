'use client';

import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { FieldRenderFormat } from '#/packages/model-field';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { Button, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { Snippet } from '#/src/components/Snippet';
import { initChurnkey } from '#/src/libs/churnkey/initChurnkey';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { ActiveSubscriptionHeader } from './ActiveSubscriptionHeader';
import { UpgradeButton } from './UpgradeButton';
import { useBillingPortal } from '../hooks/useBillingPortal';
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
  const [workspace] = useWorkspace();
  const { subscription, isLoading } = useSubscription();

  const invoiceDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd);
  const trialDateEnd = formatInvoiceDate(subscription?.invoiceDateEnd, 'MMM d y');

  const { mutateAsync: openBillingPortal, isPending: isOpeningBillingPortal } = useBillingPortal({
    onSuccess: (resp) => {
      if (resp?.success && resp.url) {
        window.location.assign(resp.url);
      }
    }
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

          <div className='justify-between flex mt-1.5'>
            {subscription.cancelAtPeriodEnd ? (
              <span className='text-gray-500 text-xs'>Expires on {invoiceDateEnd}</span>
            ) : null}
          </div>

          <div className='flex my-4 gap-4'>
            <div className='flex flex-col gap-1'>
              <span className='text-xs font-medium'>Current month spend:</span>
              <div className='h-6 flex items-center'>
                <span className='text-sm font-medium'>
                  {formatValueFull(subscription?.currentAdsSpent, {
                    format: FieldRenderFormat.USD
                  })}
                </span>
              </div>
            </div>

            <div className='flex flex-col gap-1'>
              <span className='text-xs font-medium'>Estimated subscription cost:</span>
              <div className='h-6 flex items-center'>
                <span className={classNames('text-sm font-medium')}>
                  {formatValueFull(subscription?.subscriptionCost, {
                    format: FieldRenderFormat.USD
                  })}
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
        </div>

        <div className='flex flex-col gap-2 items-center justify-start md:max-w-60 md:pt-7'>
          {subscription.id && (
            <Button
              weight={'solid'}
              size={'xl'}
              color={'primary'}
              wFull
              data-testid={'see-invoices'}
              className='justify-center'
              isLoading={isOpeningBillingPortal}
              onClick={async () => {
                const resp = await openBillingPortal();
                if (resp?.success && resp.url) {
                  window.location.assign(resp.url);
                }
              }}
            >
              Manage payment and invoices
            </Button>
          )}

          {!subscription.cancelAtPeriodEnd && (
            <Button
              weight={'outline'}
              size={'xl'}
              color={'neutral'}
              wFull
              data-testid={'cancel-subscription'}
              className='justify-center'
              onClick={async () => {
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
          )}
          {[SubscriberStatus.FREE, SubscriberStatus.CANCELLED].includes(subscription.status) && (
            <UpgradeButton
              weight={'outline'}
              size={'xl'}
              color={'neutral'}
              wFull
              className='justify-center min-w-40'
            />
          )}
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
