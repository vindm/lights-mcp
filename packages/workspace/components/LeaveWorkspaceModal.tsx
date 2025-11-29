import React from 'react';
import { useForm } from 'react-hook-form';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { Button, Modal } from '#/packages/ui';
import { useDeleteInvitationOrMemberMutation } from '#/packages/workspace-member/queries/useDeleteInvitationOrMemberMutation';

export function LeaveWorkspaceModal(props: {
  workspace?: OrganizationWorkspace;
  workspaceMember?: OrganizationWorkspace['membership'];
  onClose: () => void;
}) {
  const { workspace, workspaceMember, onClose } = props;

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({});

  const deleteHandler = useDeleteInvitationOrMemberMutation();
  const formHandler = () => {
    if (workspace && workspaceMember) {
      return deleteHandler.mutateAsync({ workspace }).then(onClose);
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
          <Button size='md' color='destructive' isLoading={isSubmitting} type='submit'>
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
