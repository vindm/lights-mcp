'use client';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';
import { Button, FormField, TextInput } from '#/packages/ui';
import { useInviteMemberMutation } from '#/packages/workspace-member/queries/useInviteMemberMutation';

export function AddMemberForm(props) {
  const { onAdded, onClose } = props;

  const analytics = useAnalytics();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({});

  const inviteMember = useInviteMemberMutation();
  const formHandler = (form: any) => {
    return inviteMember.mutateAsync(form).then(() => {
      onAdded?.();
      onClose?.();
      reset();
      analytics.track('members.invite.send');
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
            required: true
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
          color='primary'
          isLoading={isSubmitting}
          flex={true}
          justify={'center'}
          type='submit'
          icon={PaperAirplaneIcon}
          iconProps={{ className: '-rotate-45 pb-1' }}
        >
          {isSubmitting ? 'Inviting...' : 'Invite'}
        </Button>
      </div>
    </form>
  );
}
