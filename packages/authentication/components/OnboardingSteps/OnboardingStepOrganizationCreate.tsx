'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { SubmitButton } from '#/packages/authentication/components/SubmitButton';
import { FormField, Select, TextInput } from '#/packages/ui';
import { AdSpendRange } from '#/packages/workspace/types/AdSpendRange';
import { isValidName } from './isValidName';
import { OnboardingStepLayout } from './OnboardingStepLayout';

const createOrganizationSchema = z.object({
  name: z
    .string()
    .min(1, 'Organization name is required')
    .refine(isValidName, { message: 'Invalid organization name' }),
  website: z
    .string()
    .optional()
    .refine((val) => !val || val.length === 0 || z.string().url().safeParse(val).success, {
      message: 'Please type in a valid website'
    }),
  adSpendRange: z
    .enum(
      Object.keys(AdSpendRange) as [keyof typeof AdSpendRange, ...Array<keyof typeof AdSpendRange>],
      { message: 'Please select a range' }
    )
    .optional()
});

export type CreateOrganizationFormData = z.infer<typeof createOrganizationSchema>;

export interface OnboardingStepOrganizationCreateProps {
  currentStep: number;
  totalSteps: number;
  onSubmit: (data: CreateOrganizationFormData) => void | Promise<void>;
}

export const OnboardingStepOrganizationCreate = (props: OnboardingStepOrganizationCreateProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting }
  } = useForm<CreateOrganizationFormData>({
    resolver: zodResolver(createOrganizationSchema)
  });

  return (
    <OnboardingStepLayout
      currentStep={props.currentStep}
      totalSteps={props.totalSteps}
      title='Create your organization'
    >
      <form className='relative flex flex-col gap-6 mt-6' onSubmit={handleSubmit(props.onSubmit)}>
        <FormField label='Organization name' id='name' errors={[errors.name?.message]}>
          <TextInput
            id='name'
            color='default'
            placeholder='Enter organization name'
            invalid={Boolean(errors.name)}
            aria-invalid={Boolean(errors.name)}
            {...register('name')}
          />
          <p className='text-xs text-neutral-600 mt-1'>
            This is typically your company/business name
          </p>
        </FormField>

        <FormField label='Website' id='website' errors={[errors.website?.message]}>
          <TextInput
            id='website'
            color='default'
            invalid={Boolean(errors.website)}
            placeholder='www.example.com'
            aria-invalid={Boolean(errors.website)}
            {...register('website', { required: false })}
          />
        </FormField>

        <FormField
          label="What's your average monthly ad spend?"
          id='adSpendRange'
          errors={[errors.adSpendRange?.message]}
        >
          <Controller
            name='adSpendRange'
            control={control}
            render={({ field }) => (
              <Select
                wFull
                color='default'
                placeholder='Please select a range'
                options={[
                  ...Object.entries(AdSpendRange).map(([key, value]) => ({
                    id: key,
                    label: value,
                    value: key
                  }))
                ]}
                size='xl'
                buttonClassName='px-3 py-[10px] font-normal ring-neutral-300'
                containerClassName='w-full'
                actions={[]}
                {...field}
              />
            )}
          />
          <p className='text-xs text-neutral-600 mt-1'>We'll use this to tailor your experience</p>
        </FormField>

        <div className='mt-4'>
          <SubmitButton isLoading={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Continue'}
          </SubmitButton>
        </div>
      </form>
    </OnboardingStepLayout>
  );
};
