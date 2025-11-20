'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button, FormField, TextInput } from '#/packages/ui';
import { isValidName } from './isValidName';
import { OnboardingStepLayout } from './OnboardingStepLayout';

const createWorkspaceSchema = z.object({
  name: z
    .string()
    .min(1, 'Workspace name is required')
    .refine(isValidName, { message: 'Invalid workspace name' })
});

export type CreateWorkspaceFormData = z.infer<typeof createWorkspaceSchema>;

export interface OnboardingStepWorkspaceCreateProps {
  currentStep: number;
  totalSteps: number;
  onSubmit: (data: CreateWorkspaceFormData) => void | Promise<void>;
}

export const OnboardingStepWorkspaceCreate = (props: OnboardingStepWorkspaceCreateProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CreateWorkspaceFormData>({
    resolver: zodResolver(createWorkspaceSchema)
  });

  return (
    <OnboardingStepLayout
      currentStep={props.currentStep}
      totalSteps={props.totalSteps}
      title='Create your first workspace'
    >
      <form className='relative flex flex-col gap-6 mt-6' onSubmit={handleSubmit(props.onSubmit)}>
        <p className='text-sm text-neutral-700 leading-5'>
          To keep data, report and team access better organized, we recommend creating{' '}
          <span className='font-bold'>one workspace per client</span>.
        </p>

        <FormField
          label='Workspace name'
          id='name'
          errors={[
            errors.name && (errors.name?.message?.toString() || 'Please type in a workspace name')
          ]}
        >
          <TextInput
            id='name'
            color='default'
            placeholder='Enter workspace name'
            invalid={Boolean(errors.name)}
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
          />
          <p className='text-xs text-neutral-600 mt-1 leading-4'>
            Tip: Start by using the name of a client or account. You can rename this workspace later
            and create additional workspaces.
          </p>
        </FormField>

        <div className='mt-4'>
          <Button
            type='submit'
            size='lg'
            color='primary'
            wFull
            justify='center'
            flex={true}
            isDisabled={isSubmitting}
            isLoading={isSubmitting}
          >
            {isSubmitting ? 'Creating...' : 'Start using Superads'}
          </Button>
        </div>
      </form>
    </OnboardingStepLayout>
  );
};
