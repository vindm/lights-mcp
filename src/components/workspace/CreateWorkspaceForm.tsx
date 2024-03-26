'use client';
import { ExclamationCircleIcon, PlusIcon } from '@heroicons/react/20/solid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { FormField, TextInput } from '#/packages/ui';
import { createWorkspace } from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import { SubmitButton } from '#/src/components/auth/SubmitButton';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';
import { Workspace } from '#/src/types/Workspace';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { AdAccountDropdown } from '../adAccount/AdAccountDropdown';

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
  const platformOptions = usePlatformOptions();

  const setWorkspace = useWorkspace()[1];
  const queryClient = useQueryClient();
  const createWorkspaceMutation = useMutation({
    mutationFn: createWorkspace,
    onSuccess: async (workspace: Workspace) => {
      await queryClient.invalidateQueries({ queryKey: ['getWorkspaces'] });
      setWorkspace(workspace);

      await analytics.track('workspace.create', { name: workspace.name });
      if (workspace.adsAccount?.length) {
        await analytics.track('adAccount.create');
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
      <FormField
        label={'Ad accounts'}
        id={'adAccounts'}
        errors={[errors.adAccounts && 'Please connect with an ad account']}
      >
        <Controller
          name='adAccounts'
          control={control}
          render={({ field }) => (
            <div className={'space-y-2'}>
              <div className={'bg-neutral-3 rounded divide-y divide-neutral-4'}>
                {field.value?.length ? (
                  <div className={'p-4 space-y-4'}>
                    {field.value?.map((adAccount) => {
                      const platform = platformOptions.find((it) => it.value == adAccount?.type);

                      return (
                        <div
                          key={adAccount.accountId}
                          className={'flex items-center gap-x-2'}
                          data-test-id={`connected-acc-${adAccount.accountId}`}
                        >
                          <div>
                            <img className='w-4 h-4 mr-0.5' src={platform?.imgSrc} />
                          </div>
                          <div className={'flex flex-1 truncate'}>
                            <span className={'text-sm truncate'}>{adAccount.name}</span>
                          </div>
                          <span className={'text-xs text-gray-500'}>{adAccount.accountId}</span>
                          {/*<CheckCircleIcon className={'ml-2 w-4 h-4 text-gray-500'} />*/}
                        </div>
                      );
                    })}
                  </div>
                ) : null}
                <div className={''}>
                  <AdAccountDropdown
                    control={control}
                    wFull
                    buttonProps={{
                      noBorder: true,
                      className: 'p-4 py-3 hover:bg-neutral-4 rounded-t-none'
                    }}
                    className={'hover:bg-neutral-4'}
                    label={'Add accounts'}
                    icon={PlusIcon}
                  />
                </div>
              </div>
            </div>
          )}
        />
      </FormField>

      <div className={'mt-6'}>
        <SubmitButton isLoading={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </SubmitButton>
      </div>
    </form>
  );
});
