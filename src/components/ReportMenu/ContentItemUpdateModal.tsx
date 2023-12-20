'use client';
import { useCallback } from 'react';
import data from '@emoji-mart/data';
import { init } from 'emoji-mart';
import { FieldValues, useForm } from 'react-hook-form';
import { useUpdateContentItemNameAndIconMutation } from '#/src/api/contentItem';
import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { classNames } from '../../utils/classNames';
import { Modal } from '../Modal';
import Button from '../Button';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';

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

  return (
    <Modal show={true} onClose={props.onClose}>
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='sm:flex sm:items-start w-full'>
          <div className='w-full'>
            <label
              htmlFor='name'
              className='block mt-3 text-sm font-medium leading-6 text-gray-900'
            >
              Change name to:
            </label>
            <div className='relative mt-2 rounded-md shadow-sm'>
              <input
                type='text'
                id='name'
                className={classNames(
                  'w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6',
                  errors.name
                    ? 'text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm'
                    : 'ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm'
                )}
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
        <div className='mt-5 sm:mt-4 sm:flex sm:flex-row-reverse'>
          <Button size={'md'} color='primary' type='submit' wFull isLoading={isSubmitting}>
            {isSubmitting ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
