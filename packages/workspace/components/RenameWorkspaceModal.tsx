import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import React, { useCallback } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { WHITE_LABEL_LOWEST_ADSPENT } from '#/packages/subscription/constants/subscription-info';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Button, Modal, Switch, TextInput } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useWorkspaceMutation } from '../queries/useWorkspaceMutation';

export function RenameWorkspaceModal(props: { workspace?: Workspace; onClose: () => void }) {
  const [currentWorkspace] = useWorkspace();
  const { workspace, onClose } = props;
  const { subscription } = useSubscription();
  const whiteLabelEnabled =
    currentWorkspace?.id === workspace?.id &&
    subscription?.paid &&
    subscription?.currentAdsSpent &&
    subscription.currentAdsSpent >= WHITE_LABEL_LOWEST_ADSPENT;

  const { mutateAsync: updateWorkspace, isPending } = useWorkspaceMutation({
    onSuccess: () => {
      onClose();
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch
  } = useForm({
    values: {
      name: workspace?.name,
      isWhitelabel: workspace?.isWhitelabel || false
    }
  });

  const isWhitelabel = watch('isWhitelabel');

  const formHandler = useCallback(
    async ({ name, isWhitelabel }: FieldValues) => {
      if (workspace?.id && name) {
        return updateWorkspace({
          workspaceId: workspace.id,
          workspaceData: { name, isWhitelabel: whiteLabelEnabled ? isWhitelabel : undefined }
        });
      }
    },
    [updateWorkspace, workspace, whiteLabelEnabled]
  );

  return (
    <Modal show={true} onClose={onClose} title={'Workspace settings'}>
      <form onSubmit={handleSubmit(formHandler)}>
        <div className='flex flex-col gap-4'>
          <div>
            <label htmlFor='name' className='block text-sm font-medium leading-6 text-gray-900'>
              Name
            </label>
            <div className='relative mt-1 rounded-md'>
              <TextInput
                type='text'
                id='name'
                invalid={Boolean(errors.name)}
                placeholder='E.g. Coca Cola'
                aria-invalid='true'
                aria-describedby='workspace-name'
                {...register('name', { required: true })}
              />
              {errors.name && (
                <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
                  <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
                </div>
              )}
            </div>
          </div>

          {whiteLabelEnabled ? (
            <div>
              <Switch
                className={'cursor-pointer w-fit ml-0 mr-auto flex items-start justify-start'}
                isSelected={isWhitelabel}
                onChange={(checked) => setValue('isWhitelabel', checked)}
              >
                <div className={'flex flex-col items-start justify-start'}>
                  <span className={'text-xs font-medium'}>Hide Superads logo</span>
                  <span className={'text-[11px] font-normal text-gray-500'}>
                    Remove Superads logo from published boards and reports
                  </span>
                </div>
              </Switch>
            </div>
          ) : null}
        </div>

        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='neutral' weight='ghost' type='button' onClick={onClose}>
            Cancel
          </Button>

          <Button size='md' color='primary' isLoading={isSubmitting || isPending} type='submit'>
            {isSubmitting || isPending ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
