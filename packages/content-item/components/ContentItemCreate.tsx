import {
  ArrowsRightLeftIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  StarIcon
} from '@heroicons/react/24/outline';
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
  onClick: () => void;
  iconColor?: string;
}

export const ContentItemCreateModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const navigate = useRouter();
  const { actionAndContentItem } = useContentItemsActionsContext();
  const { id } = actionAndContentItem ?? {};

  const handleStandardReport = () => {
    navigate.push(`/report/draft?parentId=${id}`);
    onClose();
  };

  const handleComparativeReport = () => {
    navigate.push(`/report/draft?parentId=${id}&builder=1`);
    onClose();
  };

  const handleCategorizationReport = () => {
    navigate.push(`/report/draft?parentId=${id}&type=categorization`);
    onClose();
  };

  const handleUpliftReport = () => {
    navigate.push(`/report/draft?parentId=${id}&type=uplift`);
    onClose();
  };

  const createOptions: ContentCreateOption[] = [
    {
      id: 'standard',
      title: 'Standard report',
      description:
        'Find your top ads and best creative elements using standard or AI-powered creative breakdowns.',
      icon: StarIcon,
      onClick: handleStandardReport,
      iconColor: 'accent-3'
    },
    {
      id: 'comparative',
      title: 'Comparative report',
      description:
        'Use your naming convention or ad settings to compare different groups of ads, ad sets or campaigns to each other.',
      icon: ArrowsRightLeftIcon,
      onClick: handleComparativeReport,
      iconColor: 'accent-5'
    },
    {
      id: 'creative-categorization',
      title: 'Creative categorization report',
      description:
        'Get your ads classified into new, scaling, winners and losers. Criteria can be customized.',
      icon: LightBulbIcon,
      onClick: handleCategorizationReport,
      iconColor: 'accent-4'
    },
    {
      id: 'uplift',
      title: 'Uplift report',
      description:
        'Find your top ads and best creative elements using standard or AI-powered creative breakdowns.',
      icon: RocketLaunchIcon,
      onClick: handleUpliftReport,
      iconColor: 'accent-6'
    }
  ];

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
              onClick={option.onClick}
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
