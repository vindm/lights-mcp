import React, { useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { OrganizationType, useCreateOrganization } from '#/packages/api/organization';
import { LoaderOverlay } from '#/packages/ui';
import { CreateOrganizationFormData } from '#/packages/workspace/components/CreateOrganizationForm';
import { OnboardingStepBusinessTypeSelect } from './OnboardingStepBusinessTypeSelect';
import { OnboardingStepOrganizationCreate } from './OnboardingStepOrganizationCreate';
import {
  CreateWorkspaceFormData,
  OnboardingStepWorkspaceCreate
} from './OnboardingStepWorkspaceCreate';

enum OnboardingStep {
  SELECT_BUSINESS_TYPE = 'select-business-type',
  CREATE_ORGANIZATION = 'create-organization',
  CREATE_WORKSPACE = 'create-workspace'
}

export const OnboardingScreen = () => {
  const analytics = useAnalytics();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(
    OnboardingStep.SELECT_BUSINESS_TYPE
  );
  const [organizationType, setOrganizationType] = useState<OrganizationType | null>(null);
  const [organizationData, setOrganizationData] = useState<CreateOrganizationFormData | null>(null);

  const [redirecting, setRedirecting] = useState(false);

  const { mutateAsync: createOrganization } = useCreateOrganization({
    // TODO: Once we update organization creation endpoint, we can use the organization data to redirect to the workspace
    onSuccess: async (_organization) => {
      window.location.reload();
    },
    onError: (error) => {
      setRedirecting(false);
      console.error('Failed to create organization:', error);
    }
  });

  const handleBusinessTypeSelect = async (type: OrganizationType) => {
    setOrganizationType(type);
    setCurrentStep(OnboardingStep.CREATE_ORGANIZATION);

    analytics.track('auth.signup.business-type.select', { organizationType: type });
    analytics.track('auth.signup.create-organization.show');
  };

  const handleOrganizationFormSubmit = async (form: CreateOrganizationFormData) => {
    setOrganizationData(form);

    if (organizationType === OrganizationType.ORGANIZATION) {
      setRedirecting(true);

      try {
        await createOrganization({
          payload: {
            organization: {
              name: form.name,
              type: OrganizationType.ORGANIZATION,
              website: form.website,
              adSpendRange: form.adSpendRange
            },
            workspace: {
              name: form.name
            }
          }
        });

        analytics.track('auth.signup.create-workspace.submit', { organizationType });
      } catch (error) {
        setRedirecting(false);
        console.error('Failed to create organization and workspace:', error);
      }
    } else {
      setCurrentStep(OnboardingStep.CREATE_WORKSPACE);
    }

    analytics.track('auth.signup.create-organization.submit', {
      organizationType,
      website: form.website,
      adSpendRange: form.adSpendRange
    });
  };

  const handleWorkspaceSubmit = async (form: CreateWorkspaceFormData) => {
    if (!organizationData || !organizationType) {
      console.error('Missing organization data or type');
      return;
    }

    setRedirecting(true);

    try {
      await createOrganization({
        payload: {
          organization: {
            name: organizationData.name,
            type: organizationType,
            website: organizationData.website,
            adSpendRange: organizationData.adSpendRange
          },
          workspace: {
            name: form.name
          }
        }
      });

      analytics.track('auth.signup.create-workspace.submit', { organizationType });
    } catch (error) {
      setRedirecting(false);
      console.error('Failed to create organization and workspace:', error);
    }
  };

  if (redirecting) {
    return (
      <div className='relative h-screen w-screen'>
        <LoaderOverlay isLoading />
      </div>
    );
  }

  const totalSteps = organizationType === OrganizationType.AGENCY ? 3 : 2;

  switch (currentStep) {
    case OnboardingStep.SELECT_BUSINESS_TYPE:
      return (
        <OnboardingStepBusinessTypeSelect
          currentStep={1}
          totalSteps={totalSteps}
          onSelect={handleBusinessTypeSelect}
        />
      );

    case OnboardingStep.CREATE_ORGANIZATION:
      return (
        <OnboardingStepOrganizationCreate
          currentStep={2}
          totalSteps={totalSteps}
          onSubmit={handleOrganizationFormSubmit}
        />
      );
    case OnboardingStep.CREATE_WORKSPACE:
      return (
        <OnboardingStepWorkspaceCreate
          currentStep={3}
          totalSteps={totalSteps}
          onSubmit={handleWorkspaceSubmit}
        />
      );
    default:
      return null;
  }
};
