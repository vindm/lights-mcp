import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import React, { useCallback } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { Button, Modal, TextInput } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspaceMutation } from '../queries/useWorkspaceMutation';

export function RenameWorkspaceModal(props: { workspace?: Workspace; onClose: () => void }) {
  const { workspace, onClose } = props;

  const { mutateAsync: updateWorkspace, isPending } = useWorkspaceMutation({
    onSuccess: () => {
      onClose();
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    values: { name: workspace?.name }
  });

  const formHandler = useCallback(
    ({ name }: FieldValues) => {
      if (workspace?.id && name) {
        return updateWorkspace({
          workspaceId: workspace.id,
          workspaceData: { name }
        });
      }
    },
    [onClose, updateWorkspace, workspace]
  );

  return (
    <Modal show={true} onClose={onClose} title={'Rename workspace'}>
      <form onSubmit={handleSubmit(formHandler)}>
        <label htmlFor='name' className='block text-sm font-medium leading-6 text-gray-900'>
          Name
        </label>
        <div className='relative mt-1 rounded-md'>
          <TextInput
            type='text'
            id='name'
            invalid={Boolean(errors.name)}
            placeholder='E.g. Coca Cola'
            aria-invalid='true'
            aria-describedby='workspace-name'
            {...register('name', { required: true })}
          />
          {errors.name && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>

        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='secondary' isLoading={isSubmitting || isPending} type='submit'>
            {isSubmitting || isPending ? 'Saving...' : 'Save'}
          </Button>
          <Button size='md' color='default' type='button' onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
