import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Modal } from '#/packages/ui';
import { useDeleteInvitationOrMember } from '#/src/api/invite';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';

export function DeleteWorkspaceModal(props: {
  workspace?: Workspace;
  workspaceMember?: WorkspaceMember;
  onClose: () => void;
}) {
  const { workspace, workspaceMember, onClose } = props;

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({});

  const deleteHandler = useDeleteInvitationOrMember();
  const formHandler = () => {
    if (workspace && workspaceMember) {
      return deleteHandler.mutateAsync({ workspace, workspaceMember }).then(onClose);
    }
  };

  return (
    <Modal show={true} onClose={onClose} title={'Leave workspace'}>
      <p>
        Are you sure you want to leave <span className={'font-medium'}>{workspace?.name}</span>{' '}
        workspace?
      </p>

      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='secondary' isLoading={isSubmitting} type='submit'>
            {isSubmitting ? 'Leaving...' : 'Leave'}
          </Button>
          <Button size='md' color='default' type='button' onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
