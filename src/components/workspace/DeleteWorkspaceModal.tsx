import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { Button, Modal } from '#/packages/ui';
import { useDeleteInvitationOrMember } from '#/src/api/invite';

export function DeleteWorkspaceModal(props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({});

  const deleteHandler = useDeleteInvitationOrMember(props.member);
  const formHandler = useCallback((form: any) => {
    return deleteHandler.mutateAsync(form).then(props.onClose);
  }, []);

  return (
    <Modal show={true} onClose={props.onClose} title={'Delete member'}>
      <p>Are you sure you want to delete {props.member.email}?</p>

      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='secondary' isLoading={isSubmitting} type='submit'>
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
