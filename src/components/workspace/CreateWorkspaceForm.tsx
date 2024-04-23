'use client';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { FormField, TextInput } from '#/packages/ui';
import { createWorkspace } from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import { SubmitButton } from '#/src/components/auth/SubmitButton';
import { Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';

const cleanFormState = { name: '', adAccounts: [], website: '' };

interface CreateWorkspaceFormProps {
  onSuccess?: () => void;
}

export const CreateWorkspaceForm = forwardRef((props: CreateWorkspaceFormProps, ref) => {
  const {
    register,
    handleSubmit,
    reset,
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
      await queryClient.invalidateQueries({ queryKey: ['getWorkspaces'] });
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
      return createWorkspaceMutation.mutateAsync(form);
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
        <div className={'relative'}>
          <TextInput
            id='name'
            color={'neutral'}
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
        </div>
      </FormField>
      <FormField
        label={'Website'}
        id={'website'}
        errors={[errors.website && 'Please type in a website']}
      >
        <div className={'relative'}>
          <TextInput
            id='website'
            color={'neutral'}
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
        </div>
      </FormField>

      <div className={'mt-6'}>
        <SubmitButton isLoading={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </SubmitButton>
      </div>
    </form>
  );
});
