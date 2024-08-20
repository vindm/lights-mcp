import { useEffect } from 'react';
import { TextArea } from 'react-aria-components';
import { useForm } from 'react-hook-form';
import { Button, FormField, Modal, TextInput } from '#/packages/ui';

interface BrandDetails {
  id: string;
  name: string;
  style?: string;
  tone_of_voice?: string;
  extra_info?: string;
  lora_link?: string;
}

interface CreateBrandModalProps {
  onClose: () => void;
  onBrandSubmit: (data: any) => void;
  onBrandDelete?: (id: string) => void;
  brand?: BrandDetails;
  isLoading: boolean;
}

export function CreateBrandModal({
  onClose,
  onBrandSubmit,
  onBrandDelete,
  brand,
  isLoading
}: CreateBrandModalProps) {
  const { register, handleSubmit, reset } = useForm<BrandDetails>({
    defaultValues: brand || {}
  });

  useEffect(() => {
    if (brand) {
      reset(brand);
    }
  }, [brand, reset]);
  const onSubmit = (data: BrandDetails) => {
    onBrandSubmit(brand ? { ...data, id: brand.id } : data);
  };

  return (
    <Modal show size={'md'} onClose={onClose} title={brand ? 'Edit Brand' : 'Create a Brand'}>
      {isLoading ? (
        <div className='text-center'>Loading brand details...</div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          <FormField label='Brand Name'>
            <TextInput {...register('name')} />
          </FormField>
          <FormField label='Brand Style'>
            <TextArea
              {...register('style')}
              className='w-full p-2 border border-neutral-3 rounded-lg min-h-[100px]'
            />
          </FormField>
          <FormField label='Tone of Voice'>
            <TextArea
              {...register('tone_of_voice')}
              className='w-full p-2 border border-neutral-3 rounded-lg min-h-[100px]'
            />
          </FormField>
          <FormField label='Extra Info'>
            <TextArea
              {...register('extra_info')}
              className='w-full p-2 border border-neutral-3 rounded-lg min-h-[100px]'
            />
          </FormField>
          <FormField label='Lora Link'>
            <TextInput {...register('lora_link')} />
          </FormField>
          <Button type='submit' size='lg' color='secondary'>
            {brand ? 'Update' : 'Create'}
          </Button>
          {brand && (
            <Button
              type='button'
              size='lg'
              onClick={() => {
                onBrandDelete?.(brand.id);
              }}
            >
              Delete Brand
            </Button>
          )}
        </form>
      )}
    </Modal>
  );
}
