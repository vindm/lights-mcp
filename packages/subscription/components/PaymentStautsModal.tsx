'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Modal } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { PaymentParams } from '../constants/stripe';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriptionType } from '../types/Checkout';

export const PaymentStautsModal = () => {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const paymentParam = searchParams.get('payment');
  const source = searchParams.get('source');
  const { subscription } = useSubscription();
  const [open, setOpen] = useState(Boolean(paymentParam));

  useEffect(() => {
    if (paymentParam === PaymentParams.SUCCESS) {
      analytics.track(`subscription.checkout.${paymentParam}`, {
        subscriptionType: SubscriptionType.PROFESSIONAL,
        subscriptionCost: subscription?.subscriptionCost,
        paywallType: source
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentParam]);

  if (paymentParam !== 'success') {
    return null;
  }

  return (
    <Modal
      title={`You're now on Superads Professional!`}
      size={'lg'}
      show={open}
      onClose={() => setOpen(false)}
      overflowHidden={false}
      dialogClassName={'overflow-y-visible'}
      overlayClassName={'z-[100000000]'}
    >
      <div className='flex flex-col gap-6'>
        <span className='leading-6 text-sm'>
          Explore endless possibilities with unlimited reports, multi-account analysis, AI-analyzed
          breakdown and more.
        </span>

        <div className='flex justify-end gap-2'>
          <NavButton
            weight={'ghost'}
            size={'xl'}
            to={`/settings/subscription`}
            className={'justify-center'}
          >
            Manage my subscription
          </NavButton>
          <NavButton
            weight={'solid'}
            size={'xl'}
            color={'primary'}
            to={`/`}
            className={'justify-center'}
          >
            Go to homepage
          </NavButton>
        </div>
      </div>
    </Modal>
  );
};
