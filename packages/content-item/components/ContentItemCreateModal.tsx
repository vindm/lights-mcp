import {
  ArrowsRightLeftIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Modal } from '#/packages/ui';
import { ActionButton } from '#/src/components/ActionButton';
import { useContentItemsActionsContext } from './ContentItemActionsProvider';

interface ContentCreateOption {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  url: string;
  iconColor?: string;
}

export const ContentItemCreateModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const isUpliftReportEnabled = useFlag('superads.content-item.uplift-report');
  const navigate = useRouter();
  const { actionAndContentItem } = useContentItemsActionsContext();
  const { id } = actionAndContentItem ?? {};

  const createOptions = [
    {
      url: `/report/draft?parentId=${id}`,
      id: 'standard',
      title: 'Standard report',
      description:
        'Find your top ads and best creative elements using standard or AI-powered creative breakdowns.',
      icon: StarIcon,
      iconColor: 'accent-3'
    },
    {
      url: `/report/draft?parentId=${id}&builder=1`,
      id: 'comparative',
      title: 'Comparative report',
      description:
        'Use your naming convention or ad settings to compare different groups of ads, ad sets or campaigns to each other.',
      icon: ArrowsRightLeftIcon,
      iconColor: 'accent-5'
    },
    {
      url: `/report/draft?parentId=${id}&type=categorization`,
      id: 'creative-categorization',
      title: 'Creative categorization report',
      description:
        'Get your ads classified into new, scaling, winners and losers. Criteria can be customized.',
      icon: LightBulbIcon,
      iconColor: 'accent-4'
    },
    isUpliftReportEnabled
      ? {
          url: `/report/draft?parentId=${id}&type=uplift`,
          id: 'uplift',
          title: 'Uplift report',
          description:
            'Predict the impact of creative elements on your ads performance using AI-powered analysis with confidence levels.',
          icon: RocketLaunchIcon,
          iconColor: 'accent-6'
        }
      : null
  ].filter(Boolean) as ContentCreateOption[];

  return (
    <Modal size='xl' noPadding show={true} onClose={onClose} withClose={false}>
      <div className='p-8 mx-auto'>
        <div className='text-center mb-6'>
          <sup className='mb-1 font-medium text-sm text-gray-600'>Create report</sup>
          <h2 className='text-2xl font-medium'>What type of report do you need? 🔍</h2>
        </div>

        <div className='space-y-3'>
          {createOptions.map((option) => (
            <ActionButton
              key={option.id}
              icon={option.icon}
              label={option.title}
              message={option.description}
              onClick={() => {
                navigate.push(option.url);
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
