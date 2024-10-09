import React from 'react';
import { Button, Modal } from '#/packages/ui';
import { useDeleteCustomBreakdownMutation } from '#/src/components/CustomDimension/useCustomDimensionsQuery';

export function DeleteDimensionModal(props) {
  const deleteHandler = useDeleteCustomBreakdownMutation(props.item);

  return (
    <Modal show onClose={props.onClose} title={'Delete custom dimension'}>
      <p>Are you sure you want to delete {props.item.name} dimension?</p>

      <div className='flex justify-end mt-8 gap-2'>
        <Button
          size='md'
          color='secondary'
          isLoading={deleteHandler.isPending}
          onClick={() => deleteHandler.mutateAsync(props.item).then(props.onClose)}
        >
          {deleteHandler.isPending ? 'Delete...' : 'Delete'}
        </Button>
        <Button size='md' color='default' type='button' onClick={props.onClose}>
          Cancel
        </Button>
      </div>
    </Modal>
  );
}
