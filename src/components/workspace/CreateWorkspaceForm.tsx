'use client';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createWorkspace } from '#/src/api/workspace';
import { forwardRef, useCallback, useImperativeHandle } from 'react';
import { classNames } from '../../utils/classNames';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { AdAccountListController } from '../adAccount/AdAccountListController';
import Button from '../Button';
import { TextInput } from '../TextInput/TextInput';
import { useAnalytics } from "#/src/app/analytics";
import { Workspace } from '#/src/types/Workspace';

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

  const setWorkspace = useWorkspace()[1];
  const queryClient = useQueryClient();
  const analytics = useAnalytics()
  const createWorkspaceMutation = useMutation({
    mutationFn: createWorkspace,
    onSuccess: (workspace: Workspace) => {
      queryClient.invalidateQueries({ queryKey: ['getWorkspaces'] });
      setWorkspace(workspace);
      analytics.group(workspace.id, {name: workspace.name, website: workspace.websiteyy});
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
    <form onSubmit={handleSubmit(formHandler)}>
      <div className='sm:flex sm:items-start'>
        <div className='mt-3 text-center w-full sm:mt-0 sm:text-left'>
          <div className=''>
            <label
              htmlFor='name'
              className='block mt-3 text-sm font-medium leading-6 text-gray-900'
            >
              Name:
            </label>
            <div className='relative mt-2 rounded-md shadow-sm'>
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
            {errors.name && (
              <p className='mt-2 text-sm text-red-600' id='email-error'>
                Please type in a workspace name
              </p>
            )}

            <label
              htmlFor='website'
              className='block mt-3 text-sm font-medium leading-6 text-gray-900'
            >
              Website:
            </label>
            <div className='relative mt-2 rounded-md shadow-sm'>
              <TextInput
                id='website'
                color={'neutral'}
                invalid={Boolean(errors.website)}
                className={classNames(
                  errors.website
                    ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500'
                    : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600'
                )}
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
            {errors.website && (
              <p className='mt-2 text-sm text-red-600' id='email-error'>
                Please type in a website
              </p>
            )}

            <label
              htmlFor='adAccounts'
              className='block mt-3 text-sm font-medium leading-6 text-gray-900'
            >
              Connect your ad accounts:
            </label>
            <div className='relative mt-2 rounded-md shadow-sm'>
              <Controller
                name='adAccounts'
                control={control}
                render={({ field }) => (
                  <AdAccountListController
                    className={classNames(
                      'w-full rounded-md border-0 py-2 px-1 sm:leading-6 bg-neutral-3',
                      errors.adAccounts
                        ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                        : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
                    )}
                    control={control}
                    {...field}
                  />
                )}
              />
            </div>
            {errors.adAccounts && (
              <p className='mt-2 text-sm text-red-600' id='email-error'>
                Please connect with an ad account
              </p>
            )}
          </div>
        </div>
      </div>
      <div className='mt-8 sm:flex sm:flex-row-reverse'>
        <Button
          type='submit'
          size='lg'
          wFull
          flex={true}
          justify={'center'}
          color='primary'
          isLoading={isSubmitting}
        >
          {isSubmitting ? 'Creating...' : 'Create'}
        </Button>
      </div>
    </form>
  );
});
