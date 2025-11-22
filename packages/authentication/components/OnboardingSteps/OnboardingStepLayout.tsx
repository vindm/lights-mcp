import React from 'react';
import AuthenticationLayout from '../AuthenticationLayout';

export interface OnboardingStepLayoutProps {
  title: string;
  currentStep?: number;
  totalSteps?: number;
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
          {currentStep && totalSteps ? (
            <p className='text-sm font-medium text-neutral-600'>
              {currentStep}/{totalSteps}
            </p>
          ) : null}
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
