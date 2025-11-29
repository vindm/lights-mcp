import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Modal } from '#/packages/ui';
import { useDeleteInvitationOrMemberMutation } from '#/packages/workspace-member/queries/useDeleteInvitationOrMemberMutation';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export function DeleteMemberModal(props) {
  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({});
  const currentWorkspace = useWorkspace()[0]!;
  const deleteHandler = useDeleteInvitationOrMemberMutation();
  const formHandler = (form: any) => {
    return deleteHandler
      .mutateAsync({
        workspace: {
          ...currentWorkspace,
          membership: { memberId: props.member.memberId, inviteId: props.member.inviteId }
        }
      })
      .then(props.onClose);
  };

  return (
    <Modal
      show={true}
      onClose={props.onClose}
      title={'Delete member'}
      subtitle={
        <p>
          Are you sure you want to delete{' '}
          <span className={'font-medium'}> {props.member.email}</span>?
        </p>
      }
    >
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='destructive' isLoading={isSubmitting} type='submit'>
            {isSubmitting ? 'Deleting...' : 'Delete'}
          </Button>
          <Button size='md' color='default' type='button' onClick={props.onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
