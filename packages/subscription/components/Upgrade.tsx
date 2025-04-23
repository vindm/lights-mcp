'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button, Modal } from '#/packages/ui';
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
  const { upgradeToAgency, setOpenModal, openModal } = useUpgradeToAgency();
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
            'Connect your Facebook, TikTok, and LinkedIn accounts',
            'AI Copilot (chat with your data)',
            'Create custom breakdowns',
            `Create up to ${REPORTS_LIMIT} reports`,
            'Publish reports to the web',
            'Access to Superads Scores',
            'Unlimited team members'
          ]}
          actionsHeader={'Free, forever'}
        />

        <div className='h-px bg-gray-300 w-full lg:hidden mb-4' />

        <Plan
          type={SubscriptionType.PROFESSIONAL}
          advantages={[
            'Includes all Free features',
            'Create unlimited reports',
            'Analyze data across multiple ad accounts',
            'Unlimited date range and date comparison',
            'AI-analyzed breakdown',
            'Export reports to PDF, CSV, XLS',
            'Multiple breakdowns within same report',
            'Date comparison',
            'Priority support and onboarding'
          ]}
          actionsHeader={<span>Based on ad spend:</span>}
          actions={<UpgradeSlider />}
          highlighted
        />

        <div className='h-px bg-gray-300 w-full lg:hidden mt-4' />

        <Plan
          type={SubscriptionType.AGENCY}
          advantages={[
            'All included',
            'Priority in feature requests',
            'Slack access to the Superads engineering team',
            'Co-marketing opportunities and featured on website'
          ]}
          actionsHeader={'Custom price'}
          actions={
            subscription?.type === SubscriptionType.AGENCY ? null : (
              <Button
                weight={'outline'}
                size={'lg'}
                color={'neutral'}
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
    </>
  );
};
