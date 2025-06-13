import { ExclamationCircleIcon } from '@heroicons/react/20/solid';
import { useFlag } from '@unleash/nextjs';
import React, { useCallback, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { WHITE_LABEL_LOWEST_ADSPENT } from '#/packages/subscription/constants/subscription-info';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { Button, Modal, Switch, TextInput } from '#/packages/ui';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useWorkspaceLogoMutation } from '../queries/useWorkspaceLogoMutation';
import { useWorkspaceMutation } from '../queries/useWorkspaceMutation';

export function RenameWorkspaceModal(props: { workspace?: Workspace; onClose: () => void }) {
  const [currentWorkspace] = useWorkspace();
  const { workspace, onClose } = props;
  const [logoPreview, setLogoPreview] = useState<string | null>(workspace?.logo || null);
  const { subscription } = useSubscription();
  const logoUploadEnabled = useFlag('superads.workspace.logo.upload');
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

  const { mutateAsync: uploadLogo, isPending: isUploadingLogo } = useWorkspaceLogoMutation(
    workspace?.id
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch
  } = useForm({
    values: {
      name: workspace?.name,
      isWhitelabel: workspace?.isWhitelabel || false,
      logo: null as File | null
    }
  });

  const isWhitelabel = watch('isWhitelabel');

  const handleLogoChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        setValue('logo', file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setLogoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [setValue]
  );

  const formHandler = useCallback(
    async ({ name, isWhitelabel, logo }: FieldValues) => {
      if (workspace?.id && name) {
        // Upload logo first if provided
        if (logo instanceof File) {
          await uploadLogo(logo);
        }

        // Then update workspace data
        return updateWorkspace({
          workspaceId: workspace.id,
          workspaceData: { name, isWhitelabel: whiteLabelEnabled ? isWhitelabel : undefined }
        });
      }
    },
    [updateWorkspace, uploadLogo, workspace, whiteLabelEnabled]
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

          {logoUploadEnabled && (
            <div>
              <label className='block text-sm font-medium leading-6 text-gray-900 mb-1'>Logo</label>
              <div className='flex items-center gap-4'>
                <div className='w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden'>
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt='Workspace logo preview'
                      className='w-full h-full object-contain'
                    />
                  ) : (
                    <span className='text-gray-400 text-sm text-center px-2'>Upload image</span>
                  )}
                </div>
                <div className='flex-1 flex flex-col gap-3 justify-center'>
                  <input
                    type='file'
                    accept='image/png,image/jpeg,image/jpg,image/gif,image/svg+xml'
                    onChange={handleLogoChange}
                    className='block w-full text-sm text-gray-500
                  file:mr-4 file:py-1.5 file:px-3
                  file:rounded-md file:border-0
                  file:text-sm file:font-medium
                  file:bg-gray-100 file:text-gray-700
                  hover:file:bg-gray-200
                  file:cursor-pointer'
                  />
                  <p className='text-xs text-gray-500'>
                    Recommended: 256x256px image (PNG, JPG, GIF, SVG)
                  </p>
                </div>
              </div>
            </div>
          )}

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

          <Button
            size='md'
            color='primary'
            isLoading={isSubmitting || isPending || isUploadingLogo}
            type='submit'
          >
            {isSubmitting || isPending || isUploadingLogo ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
