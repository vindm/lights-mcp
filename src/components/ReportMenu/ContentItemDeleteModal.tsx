'use client';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDeleteContentItemMutation } from '#/src/api/contentItem';
import { Modal } from '../Modal';
import Button from '../Button';

interface ContentItemDeleteModalProps {
  item: {
    index: string;
    name: string;
    icon: any;
    isFolder?: boolean;
  };
  onClose: () => void;
  onSubmit: (item: any) => void;
}
export function ContentItemDeleteModal(props: ContentItemDeleteModalProps) {
  const {
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: { id: props.item.index }
  });

  const deleteItem = useDeleteContentItemMutation();

  const formHandler = useCallback(
    (form: any) => {
      console.log(form);
      deleteItem.mutateAsync(props.item.index).then(() => {
        props.onClose();
      });
    },
    [props.item]
  );

  const title = props.item.isFolder ? 'Delete folder' : 'Delete report';
  const message = props.item.isFolder
    ? 'Are you sure you want to delete this folder?'
    : 'Are you sure you want to delete this report?';

  return (
    <Modal title={title} show={true} absoluteHeader={false} onClose={props.onClose}>
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='sm:flex sm:items-start w-full'>
          <p className='w-full text-sm'>{message}</p>
        </div>
        <div className='mt-5 sm:mt-6 sm:flex sm:flex-row-reverse gap-2'>
          <Button color='primary' size='md' type='submit' isLoading={isSubmitting}>
            Delete
          </Button>
          <Button color='default' size='md' type='button' onClick={props.onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
