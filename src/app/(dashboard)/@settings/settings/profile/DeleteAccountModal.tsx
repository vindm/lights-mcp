'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { AvatarInitials, Button, FormField, Modal, TextInput, hashToId } from '#/packages/ui';
import { useUserDeleteMutation } from '#/packages/user/queries/useUserDeleteMutation';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { useUserWorkspaces } from '#/packages/workspace/hooks/useUserWorkspaces';

export const DeleteAccountModal = (props: {
  show: boolean;
  userInfo: IUserInfo['user'];
  onClose: () => void;
}) => {
  const { show, userInfo, onClose } = props;
  const { workspaces } = useUserWorkspaces({ enabled: show });
  const [emailConfirmation, setEmailConfirmation] = useState('');
  const deleteUserMutation = useUserDeleteMutation();
  const router = useRouter();

  const { handleSubmit: handleDeleteSubmit } = useForm();

  const isEmailMatched = emailConfirmation === userInfo.email;

  const handleDeleteAccount = async () => {
    if (!isEmailMatched) return;

    deleteUserMutation.mutate(undefined, {
      onSuccess: () => {
        toast.success('Account deleted successfully.');
        router.push('/login');
        onClose();
      },
      onError: () => {
        toast.error('Failed to delete account. Please try again.');
      }
    });
  };

  const handleClose = () => {
    setEmailConfirmation('');
    onClose();
  };

  return (
    <Modal
      show={show}
      onClose={handleClose}
      title='Delete your entire account permanently?'
      size='md'
    >
      <div className='flex flex-col gap-4'>
        <p className='text-sm text-gray-700'>
          This action cannot be undone. This will permanently delete your entire account. All
          private workspaces will be deleted, and you will be removed from all shared workspaces.
        </p>

        <div className='bg-gray-100 rounded p-4'>
          <div className='flex items-center gap-3 mb-3'>
            <AvatarInitials
              id={hashToId(userInfo?.id)}
              size={'md'}
              name={[userInfo.firstName, userInfo.lastName].filter(Boolean).join(' ')}
              picture={userInfo.profilePictureUrl}
              className={'rounded'}
            />
            <div>
              <p className='font-medium text-sm'>
                {userInfo.firstName} {userInfo.lastName}
              </p>
              <p className='text-xs text-gray-600'>{userInfo.email}</p>
            </div>
          </div>
          <p className='text-xs text-gray-600'>
            You are part of {workspaces?.length || 0} workspace
            {workspaces?.length !== 1 ? 's' : ''}
          </p>
        </div>

        <form onSubmit={handleDeleteSubmit(handleDeleteAccount)}>
          <FormField
            label={`Type your email (${userInfo.email}) to confirm`}
            errors={[!isEmailMatched && emailConfirmation ? 'Email does not match' : '']}
          >
            <TextInput
              type='email'
              value={emailConfirmation}
              onChange={(e) => setEmailConfirmation(e.target.value)}
              placeholder='Enter your email to confirm'
            />
          </FormField>

          <div className='flex justify-end gap-2 mt-6'>
            <Button size='md' color='neutral' weight='ghost' type='button' onClick={handleClose}>
              Cancel
            </Button>
            <Button
              size='md'
              color='destructive'
              type='submit'
              isLoading={deleteUserMutation.isPending}
              isDisabled={!isEmailMatched || deleteUserMutation.isPending}
            >
              {deleteUserMutation.isPending ? 'Deleting...' : 'Permanently delete my account'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
