import React from 'react';
import { useDeleteCustomBreakdownMutation } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import type { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Button, Modal } from '#/packages/ui';

export function DeleteDimensionModal(props: { item: CustomDimension; onClose: () => void }) {
  const deleteHandler = useDeleteCustomBreakdownMutation();

  return (
    <Modal show onClose={props.onClose} title={'Delete custom breakdown'}>
      <p>Are you sure you want to delete {props.item.name} dimension?</p>

      <div className='flex justify-end mt-8 gap-2'>
        <Button
          size='md'
          color='destructive'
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
