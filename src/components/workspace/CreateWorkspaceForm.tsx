'use client';
import { forwardRef, useCallback, useImperativeHandle } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { classNames, Button, TextInput, FormField } from '#/packages/ui';
import { createWorkspace } from '#/src/api/workspace';
import { Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { AdAccountListController } from '../adAccount/AdAccountListController';
import { useAnalytics } from '#/src/app/analytics';

const cleanFormState = { name: '', adAccounts: [], website: '' };

interface CreateWorkspaceFormProps {
  onSuccess?: () => void;
}

export const CreateWorkspaceForm = forwardRef((props: CreateWorkspaceFormProps, ref) => {
  const {
    register,
    control,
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
    onSuccess: (workspace: Workspace) => {
      queryClient.invalidateQueries({ queryKey: ['getWorkspaces'] });
      setWorkspace(workspace);
      analytics.track('workspace.create', { name: workspace.name });
      if (workspace.adsAccount?.length) {
        analytics.track('adAccount.create');
      }
      if (props.onSuccess) {
        props.onSuccess();
      }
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
      <FormField
        label={'Connect your ad accounts'}
        id={'adAccounts'}
        errors={[errors.adAccounts && 'Please connect with an ad account']}
      >
        <Controller
          name='adAccounts'
          control={control}
          render={({ field }) => (
            <AdAccountListController
              className={classNames(
                'w-full rounded border-0 py-2 px-1 sm:leading-6 bg-neutral-3',
                errors.adAccounts
                  ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                  : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
              )}
              control={control}
              {...field}
            />
          )}
        />
      </FormField>

      <Button
        type='submit'
        size='lg'
        wFull
        flex={true}
        justify={'center'}
        color='secondary'
        isLoading={isSubmitting}
        className={'mt-2'}
      >
        {isSubmitting ? 'Creating...' : 'Create'}
      </Button>
    </form>
  );
});
