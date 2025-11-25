import React from 'react';
import {
  CreateOrganizationForm,
  CreateOrganizationFormData
} from '#/packages/workspace/components/CreateOrganizationForm';
import { OnboardingStepLayout } from './OnboardingStepLayout';

export interface OnboardingStepOrganizationCreateProps {
  currentStep: number;
  totalSteps: number;
  onSubmit: (data: CreateOrganizationFormData) => void | Promise<void>;
}

export const OnboardingStepOrganizationCreate = (props: OnboardingStepOrganizationCreateProps) => {
  return (
    <OnboardingStepLayout
      currentStep={props.currentStep}
      totalSteps={props.totalSteps}
      title='Create your organization'
    >
      <CreateOrganizationForm
        onSubmit={props.onSubmit}
        submitButtonText='Continue'
        submitButtonLoadingText='Creating...'
      />
    </OnboardingStepLayout>
  );
};
