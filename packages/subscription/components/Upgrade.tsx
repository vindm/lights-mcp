'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Modal, pluralize } from '#/packages/ui';
import { Plan } from './Plan';
import { UpgradeSlider } from './UpgradeSlider';
import { PaymentParams } from '../constants/stripe';
import { useSubscription } from '../hooks/useSubscription';
import { useUpgradeToAgency } from '../hooks/useUpgradeToAgency';
import { SubscriptionType } from '../types/Checkout';

export const Upgrade = () => {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const { setOpenModal, openModal } = useUpgradeToAgency();
  const { subscription } = useSubscription();

  const paymentParam = searchParams.get('payment');
  const source = searchParams.get('source');

  useEffect(() => {
    if (paymentParam === PaymentParams.CANCEL) {
      analytics.track(`subscription.checkout.${paymentParam}`, {
        subscriptionType: SubscriptionType.PROFESSIONAL,
        subscriptionCost: subscription?.subscriptionCost,
        paywallType: source
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentParam]);

  return (
    <>
      <Modal
        show={openModal}
        onClose={() => setOpenModal(false)}
        title={'Upgrade to Agency partner'}
      >
        <p className='inline'>
          If you want to upgrade to Agency plan, please email{' '}
          <Link
            className='underline inline text-primary-500 hover:no-underline'
            href='mailto:jing@superads.ai'
          >
            jing@superads.ai
          </Link>{' '}
          and we will be happy to help you with the upgrade process.
        </p>
      </Modal>
      <div className='grid grid-cols-1 lg:grid-cols-10 gap-4 lg:gap-8 max-w-6xl'>
        <Plan
          type={SubscriptionType.COMMUNITY}
          advantages={[
            'Unlimited ad accounts',
            `Up to ${subscription?.limits.reports} ${pluralize(subscription?.limits.reports || 0, 'report')}`,
            'Last 30 days of ads data',
            'AI Copilot (chat with your data)',
            'Superads Scores',
            'Custom breakdowns',
            'Unlimited team members',
            'Unlimited spend'
          ]}
          actionsHeader={'Free, forever'}
        />

        <div className='h-px bg-gray-300 w-full lg:hidden mb-4' />

        <Plan
          type={SubscriptionType.PROFESSIONAL}
          advantages={[
            'Everything in free plan',
            'Unlimited reports and boards',
            'Last 365 days of ads data',
            'AI Creative Breakdowns & AI Assistant for Custom Breakdowns',
            'Multi-account & multi-breakdown reporting',
            'Date comparison',
            'Export reports',
            'Priority support'
          ]}
          actionsHeader={<span>Based on your monthly ad spend:</span>}
          actions={<UpgradeSlider />}
          highlighted
        />
      </div>
    </>
  );
};
