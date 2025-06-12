import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  AvatarInitials,
  Button,
  FormField,
  Modal,
  TextInput,
  hashToId,
  pluralize
} from '#/packages/ui';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { useDeleteWorkspaceMutation } from '#/packages/workspace-member/queries/useDeleteWorkspace';

export function DeleteWorkspaceModal(props: {
  workspace?: WorkspaceWithMembers;
  onClose: () => void;
}) {
  const { workspace, onClose } = props;
  const [nameConfirmation, setNameConfirmation] = useState('');

  const { handleSubmit } = useForm({});

  const deleteHandler = useDeleteWorkspaceMutation();

  const isNameMatched = nameConfirmation === workspace?.name;

  const formHandler = async () => {
    if (!isNameMatched || !workspace) return;

    try {
      await deleteHandler.mutateAsync({ workspace });
      onClose();
    } catch (error) {
      // Handle error silently for now
    }
  };

  const handleClose = () => {
    setNameConfirmation('');
    onClose();
  };

  return (
    <Modal
      show={true}
      onClose={handleClose}
      title={
        <div className='flex items-center gap-2 text-red-500'>
          <ExclamationCircleIcon className='w-5 h-5' />
          Delete workspace permanently?
        </div>
      }
      size='lg'
    >
      <div className='flex flex-col gap-4'>
        <p className='text-sm text-gray-800'>
          This action cannot be undone. This will permanently delete the workspace and all its data.
          All members will lose access to this workspace.
        </p>

        <div className='bg-gray-100 rounded p-4'>
          <div className='flex items-center gap-3'>
            <AvatarInitials
              id={hashToId(workspace?.id)}
              size={'lg'}
              name={workspace?.name}
              picture={workspace?.logo}
            />
            <div>
              <p className='font-medium text-sm'>{workspace?.name}</p>
              <p className='text-xs text-gray-600'>
                {workspace?.members?.length || 0}{' '}
                {pluralize(workspace?.members?.length || 0, 'member')}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(formHandler)}>
          <FormField
            label={`Type the workspace name (${workspace?.name}) to confirm`}
            errors={[!isNameMatched && nameConfirmation ? 'Workspace name does not match' : '']}
          >
            <TextInput
              type='text'
              value={nameConfirmation}
              onChange={(e) => setNameConfirmation(e.target.value)}
              placeholder='Enter workspace name to confirm'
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
              isLoading={deleteHandler.isPending}
              isDisabled={!isNameMatched}
            >
              {deleteHandler.isPending ? 'Deleting...' : 'Permanently delete workspace'}
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
