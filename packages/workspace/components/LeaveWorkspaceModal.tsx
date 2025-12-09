import React from 'react';
import { useForm } from 'react-hook-form';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { useDeleteWorkspaceMember } from '#/packages/api/workspace';
import { Button, Modal } from '#/packages/ui';

export function LeaveWorkspaceModal(props: {
  workspace?: OrganizationWorkspace;
  onClose: () => void;
}) {
  const { workspace, onClose } = props;

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({});

  const { mutateAsync: deleteMember } = useDeleteWorkspaceMember();
  const handleFormSubmit = async () => {
    if (workspace?.membership?.memberId) {
      await deleteMember({ params: { memberId: workspace.membership.memberId } });
      onClose();
    }
  };

  return (
    <Modal show={true} onClose={onClose} title={'Leave workspace'}>
      <p>
        Are you sure you want to leave <span className={'font-medium'}>{workspace?.name}</span>{' '}
        workspace?
      </p>

      <form onSubmit={handleSubmit(handleFormSubmit)}>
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
