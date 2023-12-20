'use client';
import { useCallback } from 'react';
import data from '@emoji-mart/data';
import { init } from 'emoji-mart';
import { FieldValues, useForm } from 'react-hook-form';
import { useUpdateContentItemNameAndIconMutation } from '#/src/api/contentItem';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { Modal } from '../Modal';
import Button from '../Button';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import { TextInput } from '#/src/components/TextInput';

init({ data });

type ContentItemUpdateModalProps = {
  item: ContentItemTreeItem;
  onClose: () => void;
  onSubmit: (item: any, content: any) => void;
};
export function ContentItemUpdateModal(props: ContentItemUpdateModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: { id: props.item.index, name: props.item.data.name, icon: props.item.data.icon }
  });

  const updateName = useUpdateContentItemNameAndIconMutation(props.item.index);

  const formHandler = useCallback((form: FieldValues) => {
    return Promise.all([
      updateName.mutateAsync({ name: form.name, icon: JSON.stringify(form.icon) })
    ]).then(() => {
      props.onClose();
      if (props.onSubmit) {
        props.onSubmit(props.item, { name: form.name, icon: form.icon });
      }
    });
  }, []);

  const title = props.item.isFolder ? 'Rename folder' : 'Rename report';

  return (
    <Modal title={title} show={true} absoluteHeader={false} onClose={props.onClose}>
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='sm:flex sm:items-start w-full'>
          <div className='w-full'>
            <label htmlFor='name' className='block text-sm font-medium leading-6 text-gray-900'>
              New name:
            </label>
            <div className='relative mt-2 rounded-md'>
              <TextInput
                type='text'
                id='name'
                invalid={Boolean(errors.name)}
                placeholder='E.g. Coca Cola'
                aria-invalid='true'
                aria-describedby='email-error'
                {...register('name', { required: true })}
              />
              {errors.name && (
                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
                  <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
                </div>
              )}
            </div>
            {errors.name && (
              <p className='mt-2 text-sm text-red-600' id='email-error'>
                Please type in a name
              </p>
            )}
          </div>
        </div>
        <div className='mt-5 sm:mt-6 sm:flex sm:flex-row-reverse'>
          <Button size={'md'} color='primary' type='submit' isLoading={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
