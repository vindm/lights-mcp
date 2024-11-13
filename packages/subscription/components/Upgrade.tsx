'use client';

import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button } from '#/packages/ui';
import { Plan } from './Plan';
import { UpgradeSlider } from './UpgradeSlider';
import { PaymentParams } from '../constants/stripe';
import { REPORTS_LIMIT } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';
import { useUpgradeToAgency } from '../hooks/useUpgradeToAgency';
import { SubscriptionType } from '../types/Checkout';

export const Upgrade = () => {
  const analytics = useAnalytics();
  const searchParams = useSearchParams();
  const { upgradeToAgency } = useUpgradeToAgency();
  const { subscription } = useSubscription();

  const paymentParam = searchParams.get('payment');

  useEffect(() => {
    if (paymentParam === PaymentParams.CANCEL) {
      analytics.track(`subscription.checkout.${paymentParam}`, {
        subscriptionType: SubscriptionType.PROFESSIONAL
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentParam]);

  return (
    <div className='grid grid-cols-1 md:grid-cols-10 gap-4 md:gap-8 max-w-6xl'>
      <Plan
        type={SubscriptionType.COMMUNITY}
        advantages={[
          'Connect your Facebook, TikTok, and LinkedIn data',
          'AI Copilot (chat with your data)',
          'Create custom dimensions',
          `Create up to ${REPORTS_LIMIT} reports`,
          'Unlimited team members'
        ]}
        actionsHeader={'Free, forever'}
      />

      <div className='h-px bg-gray-300 w-full md:hidden mb-4' />

      <Plan
        type={SubscriptionType.PROFESSIONAL}
        advantages={[
          'Includes all Community features',
          'Create unlimited reports',
          'Multi-account analysis',
          'AI-analyzed breakdown (including fine-tuning)',
          'Attribution model integration (soon)',
          'Priority support and onboarding'
        ]}
        actionsHeader={
          <span>
            <b>Starting at $49/month</b>, based on ad spend:
          </span>
        }
        actions={<UpgradeSlider />}
        highlighted
      />

      <div className='h-px bg-gray-300 w-full md:hidden mt-4' />

      <Plan
        type={SubscriptionType.AGENCY}
        advantages={[
          'All included',
          'Priority in feature requests',
          'Exclusive Slack access to the engineering team',
          'Co-marketing opportunities and website mention'
        ]}
        actionsHeader={'Custom price'}
        actions={
          subscription?.type === SubscriptionType.AGENCY ? null : (
            <Button
              weight={'outline'}
              size={'xl'}
              color={'secondary'}
              className={'w-fit mt-4'}
              onClick={() => upgradeToAgency()}
              data-testid={'upgrade-contact-us-intercom'}
            >
              Contact us
            </Button>
          )
        }
      />
    </div>
  );
};
