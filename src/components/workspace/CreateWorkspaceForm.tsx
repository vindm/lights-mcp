'use client';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { getLocalTimeZone } from '@internationalized/date';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';
import { FormField, Select, TextInput } from '#/packages/ui';
import { createWorkspace } from '#/src/api/workspace';
import { SubmitButton } from '#/src/components/auth/SubmitButton';
import { getWorkspacesQueryKey } from '#/src/queries/useWorkspacesQuery';
import { Workspace } from '#/src/types/Workspace';
import { IndustryType } from './IndustryType';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';

const cleanFormState = { name: '', adAccounts: [], website: '', industryType: '' };

interface CreateWorkspaceFormProps {
  onSuccess?: () => void;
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
  const analytics = useAnalytics();

  const setWorkspace = useWorkspace()[1];
  const queryClient = useQueryClient();
  const createWorkspaceMutation = useMutation({
    mutationFn: createWorkspace,
    onSuccess: async (workspace: Workspace) => {
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });
      setWorkspace(workspace);

      await analytics.track('workspace.create', { name: workspace.name });

      if (workspace.adsAccount?.length) {
        workspace.adsAccount.forEach((adAccount) => {
          analytics.track('adAccount.create', {
            type: adAccount.type
          });
        });
      }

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
    <form className={'flex flex-col gap-y-4 mt-4'} onSubmit={handleSubmit(formHandler)}>
      <FormField
        label={'Name'}
        id={'name'}
        errors={[errors.name && 'Please type in a workspace name']}
      >
        <TextInput
          id='name'
          color={'default'}
          placeholder='E.g. Coca Cola'
          invalid={Boolean(errors.name)}
          aria-invalid='true'
          aria-describedby='email-error'
          {...register('name', { required: true })}
        />
        {errors.name && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>
      <FormField
        label={'Website'}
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
                  label: value,
                  value: key
                }))
              ]}
              size={'xl'}
              buttonClassName='px-3 py-[10px] font-normal ring-neutral-3'
              {...field}
            />
          )}
        />
        {errors.industry && (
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
