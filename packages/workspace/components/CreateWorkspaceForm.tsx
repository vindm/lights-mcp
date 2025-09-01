'use client';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { getLocalTimeZone } from '@internationalized/date';
import React, { forwardRef, useCallback, useImperativeHandle, useState } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { SubmitButton } from '#/packages/authentication/components/SubmitButton';
import { FormField, LoaderOverlay, Select, TextInput } from '#/packages/ui';
import { useCreateWorkspaceMutation } from '#/packages/workspace/queries/useCreateWorkspaceMutation';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { IndustryType } from './IndustryType';
import { AdSpendRange } from '../types/AdSpendRange';

const cleanFormState = { name: '', adAccounts: [], website: '', industryType: '' };

export interface CreateWorkspaceFormProps {
  onSuccess?: () => void | Promise<void>;
}

export const CreateWorkspaceForm = forwardRef((props: CreateWorkspaceFormProps, ref) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting }
  } = useForm();

  useImperativeHandle(ref, () => ({
    reset() {
      reset(cleanFormState);
    }
  }));

  const [redirecting, setRedirecting] = useState(false);
  const setWorkspace = useWorkspace()[1];
  const createWorkspaceMutation = useCreateWorkspaceMutation({
    onSuccess: async (workspace: Workspace) => {
      setRedirecting(true);
      setWorkspace(workspace);
      props.onSuccess?.();
    }
  });

  const formHandler = useCallback(
    (form: FieldValues) => {
      return createWorkspaceMutation.mutateAsync({ ...form, timezone: getLocalTimeZone() });
    },
    [createWorkspaceMutation]
  );

  return (
    <form className={'relative flex flex-col gap-y-4 mt-4'} onSubmit={handleSubmit(formHandler)}>
      <LoaderOverlay isLoading={redirecting} />
      <FormField
        label={'Name'}
        id={'name'}
        errors={[
          errors.name && (errors.name?.message?.toString() || 'Please type in a workspace name')
        ]}
      >
        <TextInput
          id='name'
          color={'default'}
          placeholder='E.g. Coca Cola'
          invalid={Boolean(errors.name)}
          aria-invalid='true'
          aria-describedby='email-error'
          {...register('name', {
            required: true,
            validate: {
              noSpam: (value) => {
                const spamPatterns = [
                  /^(?:https?:\/\/|www\.)/i,
                  /(\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g
                ];
                const isSpam = spamPatterns.some((pattern) => pattern.test(value));

                if (isSpam) {
                  return 'Invalid workspace name';
                }

                return true;
              }
            }
          })}
        />
        {errors.name && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>
      <FormField
        label={'Website'}
        helpText={`We'll use this to automatically fetch your workspace logo`}
        id={'website'}
        errors={[errors.website && 'Please type in a website']}
      >
        <TextInput
          id='website'
          color={'default'}
          invalid={Boolean(errors.website)}
          placeholder='E.g. www.coca-cola.com'
          aria-invalid='true'
          aria-describedby='email-error'
          {...register('website', { required: false })}
        />
        {errors.website && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>
      <FormField
        label={'Industry'}
        id={'industryType'}
        errors={[errors.industry && 'Please choose the industry']}
      >
        <Controller
          name='industryType'
          control={control}
          render={({ field }) => (
            <Select
              wFull
              color={'default'}
              placeholder='Please choose the industry'
              options={[
                ...Object.entries(IndustryType).map(([key, value]) => ({
                  id: key,
                  label: value,
                  value: key
                }))
              ]}
              size={'xl'}
              buttonClassName='px-3 py-[10px] font-normal ring-neutral-300'
              containerClassName={'w-full'}
              {...field}
            />
          )}
        />
        {errors.industryType && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>

      <FormField
        label={`What's your average monthly ad spend?`}
        helpText={`We'll use this to tailor your experience`}
        id={'adSpendRange'}
        errors={[errors.adSpendRange && 'Please select a range']}
      >
        <Controller
          name='adSpendRange'
          control={control}
          render={({ field }) => (
            <Select
              wFull
              color={'default'}
              placeholder='Please select a range'
              options={[
                ...Object.entries(AdSpendRange).map(([key, value]) => ({
                  id: key,
                  label: value,
                  value: key
                }))
              ]}
              size={'xl'}
              buttonClassName='px-3 py-[10px] font-normal ring-neutral-300'
              containerClassName={'w-full'}
              {...field}
            />
          )}
        />
        {errors.adSpendRange && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>

      <div className={'mt-6'}>
        <SubmitButton isLoading={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </SubmitButton>
      </div>
    </form>
  );
});
