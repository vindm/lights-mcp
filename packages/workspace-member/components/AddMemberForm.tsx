'use client';

import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAnalytics } from '#/packages/analytics';
import { Button, FormField, TextInput } from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import {
  InviteMemberRequest,
  useInviteMemberMutation
} from '#/packages/workspace-member/queries/useInviteMemberMutation';

interface AddMemberFormProps {
  onAdded?: () => void;
  onClose?: () => void;
  existingUsers?: WorkspaceMember[];
}

export const AddMemberForm: React.FC<AddMemberFormProps> = ({
  onAdded,
  onClose,
  existingUsers
}) => {
  const analytics = useAnalytics();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<InviteMemberRequest>({});

  const inviteMember = useInviteMemberMutation();

  const formHandler = async (form: InviteMemberRequest) => {
    await inviteMember.mutateAsync(form);
    onAdded?.();
    onClose?.();
    reset();
    analytics.track('members.invite.send');
    toast.success('Invite sent!');
  };

  return (
    <form onSubmit={handleSubmit(formHandler)}>
      <FormField
        id={'email'}
        label={'Email'}
        errors={[
          errors.email?.message
            ? (errors.email?.message as string)
            : errors.email && 'Invalid email'
        ]}
      >
        <TextInput
          type='email'
          id='email'
          invalid={Boolean(errors.email)}
          placeholder='E.g. john.doe@warnergroup.com'
          aria-invalid='true'
          aria-describedby='email-error'
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: 'Invalid email address'
            },
            validate: (value) => {
              if (existingUsers?.some((user) => user.email === value)) {
                return 'This email already exists';
              }
            }
          })}
        />
        {errors.email && (
          <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
            <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
          </div>
        )}
      </FormField>
      <div className='flex justify-end mt-8 gap-2'>
        <Button size='md' color='neutral' weight='ghost' type='button' onClick={onClose}>
          Cancel
        </Button>

        <Button
          size='md'
          color='primary'
          isLoading={isSubmitting}
          flex={true}
          justify={'center'}
          type='submit'
        >
          {isSubmitting ? 'Inviting...' : 'Invite'}
        </Button>
      </div>
    </form>
  );
};
