import { ArrowsRightLeftIcon, RocketLaunchIcon, StarIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
// import { useRouter } from 'next/navigation';
import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { Modal } from '#/packages/ui';
import { TabsIcon } from '#/packages/ui/src/icons/TabsIcon';
import { ActionButton } from '#/src/components/ActionButton';
import { useContentItemsActionsContext } from './ContentItemActionsProvider';

interface ContentCreateOption {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  url: string;
  iconColor?: string;
  isPro?: boolean;
}

export const ContentItemCreateModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const isUpliftReportEnabled = useFlag('superads.content-item.uplift-report');
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();

  // const navigate = useRouter();
  const { actionAndContentItem } = useContentItemsActionsContext();
  const { id } = actionAndContentItem ?? {};

  const createOptions = [
    {
      url: `/report/draft?parentId=${id}`,
      id: 'standard',
      title: 'Discover top performers',
      description: 'Find your top ads and best creative elements using any type of breakdown.',
      icon: StarIcon,
      iconColor: 'accent-3'
    },
    {
      url: `/report/draft?parentId=${id}&builder=1`,
      id: 'comparative',
      title: 'Compare custom groups',
      description:
        'Use your naming convention or ad settings to compare different creative groups to each other.',
      icon: ArrowsRightLeftIcon,
      iconColor: 'accent-5'
    },
    {
      url: `/report/draft?parentId=${id}&type=categorization`,
      id: 'creative-categorization',
      title: 'Creative categorization',
      description:
        'Automatically sort your ads into groups like New, Winners and Loosers. Rules are customizable.',
      icon: TabsIcon,
      iconColor: 'accent-4',
      isPro: true
    },
    isUpliftReportEnabled
      ? {
          url: `/report/draft?parentId=${id}&type=uplift`,
          id: 'uplift',
          title: 'Uplift report',
          description:
            'Predict the impact of creative elements on your ads performance using AI-powered analysis with confidence levels.',
          icon: RocketLaunchIcon,
          iconColor: 'accent-6',
          isPro: true
        }
      : null
  ].filter(Boolean) as ContentCreateOption[];

  return (
    <Modal size='xl' noPadding show={true} onClose={onClose} withClose={false}>
      <div className='p-8 mx-auto'>
        <div className='text-center mb-6'>
          <sup className='mb-1 font-medium text-sm text-gray-600'>Create report</sup>
          <h2 className='text-2xl font-medium'>What would you like to do? 🔎</h2>
        </div>

        <div className='space-y-3'>
          {createOptions.map((option) => (
            <ActionButton
              key={option.id}
              icon={option.icon}
              label={option.title}
              message={option.description}
              isPro={option.isPro}
              onClick={() => {
                if (option.isPro && !subscription?.paid) {
                  paywallTrigger(PAYWALL_TYPE.CATEGORIZATION_REPORT);
                  analytics.track('upgrade.paywall', {
                    currentSubscription: subscription?.type,
                    paywallType: PAYWALL_TYPE.CATEGORIZATION_REPORT
                  });
                } else {
                  analytics.track('contentItem.draft.create', {
                    type: option.id
                  });
                  window.open(option.url, '_self');
                }

                onClose();
              }}
              labelClassName='text-base'
              iconColor={option.iconColor}
              withChevron={true}
            />
          ))}
        </div>
      </div>
    </Modal>
  );
};
