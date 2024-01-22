import { useForm } from 'react-hook-form';
import { useDeleteInvitationOrMember } from '#/src/api/invite';
import React, { useCallback } from 'react';
import { Button, Modal } from '#/packages/ui';

export function DeleteMemberModal(props) {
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
    <Modal show={true} onClose={props.onClose}>
      <h3>Are you sure you want to delete {props.member.email}?</h3>

      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex justify-between mt-4 gap-2'>
          <Button
            size='md'
            color='secondary'
            isLoading={isSubmitting}
            className='w-1/2'
            type='submit'
          >
            {isSubmitting ? 'Delete...' : 'Delete'}
          </Button>
          <Button size='md' color='default' className='w-1/2' type='button' onClick={props.onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
