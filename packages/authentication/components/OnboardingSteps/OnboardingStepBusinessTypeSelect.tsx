'use client';
import { BuildingOffice2Icon, MegaphoneIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { OrganizationType } from '#/packages/api/organization';
import { Button, classNames } from '#/packages/ui';
import { OnboardingStepLayout } from './OnboardingStepLayout';

interface BusinessTypeOption {
  id: OrganizationType;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const businessTypeOptions: BusinessTypeOption[] = [
  {
    id: OrganizationType.AGENCY,
    title: 'Agency',
    description: 'I work at an agency and serve multiple clients',
    icon: <MegaphoneIcon className='text-accent-4 w-5 h-5' />
  },
  {
    id: OrganizationType.ORGANIZATION,
    title: 'In-house team',
    description: 'I work at a company with its own internal marketing team',
    icon: <BuildingOffice2Icon className='text-accent-5 w-5 h-5' />
  }
];

export interface OnboardingStepBusinessTypeSelectProps {
  currentStep: number;
  totalSteps: number;
  onSelect: (businessType: OrganizationType) => void | Promise<void>;
}

export const OnboardingStepBusinessTypeSelect = (props: OnboardingStepBusinessTypeSelectProps) => {
  const [selectedType, setSelectedType] = useState<OrganizationType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelect = (type: OrganizationType) => {
    setSelectedType(type);
  };

  const handleContinue = async () => {
    if (!selectedType) {
      return;
    }

    setIsSubmitting(true);
    await props.onSelect(selectedType);
    setIsSubmitting(false);
  };

  return (
    <OnboardingStepLayout
      currentStep={props.currentStep}
      totalSteps={props.totalSteps}
      title='What kind of business best represents you?'
    >
      <div className='flex flex-col gap-10 mt-10'>
        <div className='grid grid-cols-2 gap-3'>
          {businessTypeOptions.map((option) => (
            <Button
              key={option.id}
              type='button'
              onClick={() => handleSelect(option.id)}
              plain
              className={classNames(
                '!flex !flex-col !items-stretch !whitespace-normal !max-w-none !font-normal gap-4 p-6 rounded-lg border transition-all',
                'focus:outline-none',
                selectedType === option.id
                  ? 'border-primary-500 bg-primary-50 hover:border-primary-500'
                  : 'border-neutral-200 bg-white hover:border-neutral-300'
              )}
            >
              <div className='flex items-center justify-center w-10 h-10 rounded-full bg-white border border-black/10'>
                {option.icon}
              </div>
              <div className='flex flex-col gap-1 items-start text-left'>
                <div className='text-base font-medium text-neutral-900'>{option.title}</div>
                <div className='text-sm font-normal text-neutral-700'>{option.description}</div>
              </div>
            </Button>
          ))}
        </div>

        <Button
          size='lg'
          color='primary'
          type='button'
          wFull
          justify='center'
          flex={true}
          isDisabled={!selectedType || isSubmitting}
          isLoading={isSubmitting}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </OnboardingStepLayout>
  );
};
