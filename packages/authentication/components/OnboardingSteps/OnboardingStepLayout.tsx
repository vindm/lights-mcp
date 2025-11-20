import React from 'react';
import AuthenticationLayout from '../AuthenticationLayout';

export interface OnboardingStepLayoutProps {
  currentStep: number;
  totalSteps: number;
  title: string;
  children: React.ReactNode;
}

export const OnboardingStepLayout = ({
  currentStep,
  totalSteps,
  title,
  children
}: OnboardingStepLayoutProps) => {
  return (
    <AuthenticationLayout
      header={
        <div className='flex flex-col gap-1 items-center'>
          <p className='text-sm font-medium text-neutral-600'>
            {currentStep}/{totalSteps}
          </p>
          <h2 className='text-2xl font-medium text-neutral-900'>{title}</h2>
        </div>
      }
      id={`onboarding-step-${currentStep}`}
      isModal
    >
      {children}
    </AuthenticationLayout>
  );
};
