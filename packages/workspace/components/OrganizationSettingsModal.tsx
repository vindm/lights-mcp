import React, { ChangeEvent, useEffect, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import {
  useOrganizationLogoMutation,
  useReadOrganization,
  useUpdateOrganization
} from '#/packages/api/organization/api-organization';
import { Button, Modal, TextInput } from '#/packages/ui';
import { LogoUploadField } from './LogoUploadField';

interface OrganizationSettingsModalProps {
  show?: boolean;
  setOpen?: (value: boolean) => void;
}

export function OrganizationSettingsModal(props: OrganizationSettingsModalProps) {
  const { data: organization } = useReadOrganization();
  const [logoPreview, setLogoPreview] = useState<string | undefined>(organization?.logo);

  const { mutateAsync: updateOrganization, isPending } = useUpdateOrganization({
    onSuccess: () => {
      props.setOpen?.(false);
    }
  });

  const { mutateAsync: uploadLogo, isPending: isUploadingLogo } = useOrganizationLogoMutation(
    organization?.id || ''
  );

  useEffect(() => {
    setLogoPreview(organization?.logo);
  }, [organization?.logo]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    values: {
      name: organization?.name
    }
  });

  const formHandler = async ({ name }: FieldValues) => {
    if (organization?.id && name) {
      return updateOrganization({
        payload: { name }
      });
    }
  };

  const handleLogoChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      try {
        await uploadLogo(file);
      } catch (error) {
        console.error('Failed to upload logo:', error);
        setLogoPreview(organization?.logo);
      }
    }
  };

  const handleClose = () => {
    props.setOpen?.(false);
  };

  return (
    <Modal show={Boolean(props.show)} onClose={handleClose} title={'Organization settings'}>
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
                placeholder='E.g. Acme Corporation'
                aria-invalid='true'
                aria-describedby='organization-name'
                {...register('name', { required: true })}
              />
            </div>
            <p className='mt-1 text-xs text-gray-500'>
              This is typically your company/business name.
            </p>
          </div>

          <LogoUploadField
            logoPreview={logoPreview}
            onChange={handleLogoChange}
            altText='Organization logo preview'
            disabled={isUploadingLogo}
          />
        </div>

        <div className='flex justify-end mt-8 gap-2'>
          <Button size='md' color='neutral' weight='ghost' type='button' onClick={handleClose}>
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
