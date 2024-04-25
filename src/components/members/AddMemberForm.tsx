'use client';
import { ExclamationCircleIcon, PaperAirplaneIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, FormField, TextInput } from '#/packages/ui';
import { useInviteMember } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';

export function AddMemberForm(props) {
  const { onAdded, onClose } = props;

  const analytics = useAnalytics();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({});

  const inviteMember = useInviteMember();
  const formHandler = (form: any) => {
    return inviteMember.mutateAsync(form).then(() => {
      onAdded?.();
      onClose?.();
      reset();
      analytics.track('members.invite');
    });
  };

  return (
    <form onSubmit={handleSubmit(formHandler)}>
      <FormField id={'email'} label={'Email'} errors={[errors.email && 'Invalid email']}>
        <TextInput
          type='email'
          id='email'
          invalid={Boolean(errors.email)}
          placeholder='E.g. john.doe@warnergroup.com'
          aria-invalid='true'
          aria-describedby='email-error'
          {...register('email', {
            required: true,
            pattern: {
              value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: 'Invalid email address'
            }
          })}
        />
        {errors.email && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>
      {/*
        <label htmlFor='role' className='block mt-3 text-sm font-medium leading-6 text-gray-900'>
          Role:
        </label>
        We don't need roles for now
        <div className='relative mt-2 rounded-md shadow-sm'>
          <select
            id='role'
            className={classNames(
              'w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6',
              errors.name
                ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
            )}
            placeholder='E.g. john.doe@warnergroup.com'
            aria-invalid='true'
            aria-describedby='email-error'
            {...register('role', { required: true })}
          >
            <option value='ADMIN'>Admin</option>
            <option value='COLLABORATOR'>Collaborator</option>
          </select>
          {errors.role && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>
        */}
      <div className={'flex justify-end mt-6'}>
        <Button
          color='secondary'
          isLoading={isSubmitting}
          flex={true}
          justify={'center'}
          type='submit'
          icon={PaperAirplaneIcon}
        >
          {isSubmitting ? 'Inviting...' : 'Invite'}
        </Button>
      </div>
    </form>
  );
}
