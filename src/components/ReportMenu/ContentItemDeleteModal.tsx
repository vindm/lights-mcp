'use client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDeleteContentItemMutation } from '#/src/queries/useContentItemMutation';
import { Button, Modal } from 'packages/ui';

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

  const navigate = useRouter();
  const deleteItem = useDeleteContentItemMutation();

  const formHandler = useCallback(
    (form: any) => {
      deleteItem.mutateAsync(props.item.index).then(() => {
        props.onClose();
        navigate.replace('/');
      });
    },
    [props.item]
  );

  const title = props.item.isFolder ? 'Delete folder' : 'Delete report';
  const message = props.item.isFolder
    ? 'Are you sure you want to delete this folder?'
    : 'Are you sure you want to delete this report?';

  return (
    <Modal title={title} show={true} onClose={props.onClose}>
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='sm:flex sm:items-start w-full'>
          <p className='w-full text-sm'>{message}</p>
        </div>
        <div className='mt-5 sm:mt-6 sm:flex sm:flex-row-reverse gap-2'>
          <Button
            color='secondary'
            size='md'
            type='submit'
            isLoading={isSubmitting || deleteItem.isPending}
          >
            Delete
          </Button>
        </div>
      </form>
    </Modal>
  );
}
