'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Button, Select } from '#/packages/ui';
import { CreateBrandModal } from './CreateBrandModal';

interface Brand {
  id: string;
  name: string;
}

interface BrandDetails extends Brand {
  style?: string;
  tone_of_voice?: string;
  extra_info?: string;
  lora_link?: string;
}

interface BrandSelectorProps {
  activeBrandId: string | null;
  setActiveBrandId: (id: string | null) => void;
}

const TEMP_BRAND_ID = 'temp-brand-id';

export function BrandSelector({ activeBrandId, setActiveBrandId }: BrandSelectorProps) {
  const [brandModalState, setBrandModalState] = useState<'closed' | 'create' | 'edit'>('closed');
  const queryClient = useQueryClient();

  const { data: brands, isLoading } = useQuery<Brand[]>({
    queryKey: ['brands'],
    queryFn: () => fetch('/api/adgen/brands').then((res) => res.json())
  });

  const { data: activeBrandDetails, isLoading: isLoadingBrandDetails } = useQuery<BrandDetails>({
    queryKey: ['brand', activeBrandId],
    queryFn: () => fetch(`/api/adgen/brands/${activeBrandId}`).then((res) => res.json()),
    enabled: !!activeBrandId && brandModalState === 'edit'
  });

  const createBrandMutation = useMutation({
    mutationFn: (newBrand: Omit<Brand, 'id'>) =>
      fetch('/api/adgen/brands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBrand)
      }).then((res) => res.json()),
    onMutate: async (newBrand) => {
      setBrandModalState('closed');

      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['brands'] });

      // Snapshot the previous value
      const previousBrands = queryClient.getQueryData<Brand[]>(['brands']);

      // Optimistically update to the new value
      const optimisticBrand: Brand = { id: TEMP_BRAND_ID, ...newBrand };
      queryClient.setQueryData<Brand[]>(['brands'], (old) => [...(old || []), optimisticBrand]);

      // Set current brand to the new one
      setActiveBrandId(optimisticBrand.id);

      // Return a context object with the snapshotted value
      return { previousBrands };
    },
    onSuccess: (newBrand) => {
      // Update the query data with the new brand ID
      queryClient.setQueryData<Brand[]>(['brands'], (oldBrands) =>
        oldBrands?.map((brand) =>
          brand.id === TEMP_BRAND_ID ? { ...brand, id: newBrand.id } : brand
        )
      );

      // Set the new brand as the active one
      setActiveBrandId(newBrand.id);
    },
    onError: (err, newBrand, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      queryClient.setQueryData(['brands'], context?.previousBrands);
      setActiveBrandId(null);
      // TODO: open the modal back up with the previous values
    },
    onSettled: () => {
      // Always refetch after error or success to ensure we have the correct data
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    }
  });

  const updateBrandMutation = useMutation({
    mutationFn: ({ id, ...updatedBrand }: any) =>
      fetch(`/api/adgen/brands/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBrand)
      }).then((res) => res.json()),
    onMutate: async (updatedBrand) => {
      setBrandModalState('closed');

      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['brands'] });
      await queryClient.cancelQueries({ queryKey: ['brand', updatedBrand.id] });

      // Snapshot the previous values
      const previousBrands = queryClient.getQueryData<Brand[]>(['brands']);
      const previousBrandDetails = queryClient.getQueryData<BrandDetails>([
        'brand',
        updatedBrand.id
      ]);

      // Optimistically update to the new value
      queryClient.setQueryData<Brand[]>(
        ['brands'],
        (old) =>
          old?.map((brand) =>
            brand.id === updatedBrand.id ? { ...brand, ...updatedBrand } : brand
          ) || []
      );
      queryClient.setQueryData(['brand', updatedBrand.id], updatedBrand);

      // Return a context with the snapshotted values
      return { previousBrands, previousBrandDetails };
    },
    onError: (err, updatedBrand, context) => {
      // If the mutation fails, use the context we returned above
      queryClient.setQueryData(['brands'], context?.previousBrands);
      queryClient.setQueryData(['brand', updatedBrand.id], context?.previousBrandDetails);
    },
    onSettled: (data, error, variables) => {
      // Always refetch after error or success:
      queryClient.invalidateQueries({ queryKey: ['brands'] });
      queryClient.invalidateQueries({ queryKey: ['brand', variables.id] });
    }
  });

  const handleBrandSubmit = (data: any) => {
    if (brandModalState === 'edit') {
      updateBrandMutation.mutate(data);
    } else {
      createBrandMutation.mutate(data);
    }
  };

  const deleteBrandMutation = useMutation({
    mutationFn: (brandId: string) =>
      fetch(`/api/adgen/brands/${brandId}`, {
        method: 'DELETE'
      }).then((res) => res.json()),
    onMutate: async (deletedBrandId) => {
      setBrandModalState('closed');

      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['brands'] });

      // Snapshot the previous value
      const previousBrands = queryClient.getQueryData<Brand[]>(['brands']);

      // Optimistically remove the brand from the list
      queryClient.setQueryData<Brand[]>(['brands'], (old) =>
        old ? old.filter((brand) => brand.id !== deletedBrandId) : []
      );

      // If the deleted brand was active, set activeBrandId to null
      if (activeBrandId === deletedBrandId) {
        setActiveBrandId(null);
      }

      // Return a context with the snapshotted value
      return { previousBrands };
    },
    onError: (err, data, context) => {
      // If the mutation fails, use the context we returned above
      queryClient.setQueryData(['brands'], context?.previousBrands);
    },
    onSettled: () => {
      // Always refetch after error or success:
      queryClient.invalidateQueries({ queryKey: ['brands'] });
    }
  });

  const handleDeleteBrand = (brandId: string) => {
    if (window.confirm('Are you sure you want to delete this brand?')) {
      deleteBrandMutation.mutate(brandId);
    }
  };

  if (isLoading) return <div className='text-sm font-normal'>Loading brands...</div>;

  // TODO: Disallow editing the temp brand and sending messages with it
  const isBrandValid = activeBrandId !== TEMP_BRAND_ID;

  return (
    <>
      {brandModalState !== 'closed' && (
        <CreateBrandModal
          brand={brandModalState === 'edit' ? activeBrandDetails : undefined}
          onClose={() => setBrandModalState('closed')}
          onBrandSubmit={handleBrandSubmit}
          onBrandDelete={handleDeleteBrand}
          isLoading={isLoadingBrandDetails}
        />
      )}
      <div className='flex flex-row gap-2'>
        {activeBrandId && <Button onClick={() => setBrandModalState('edit')}>Edit</Button>}
        <Select
          options={[
            ...(brands?.map((brand) => ({
              label: brand.name,
              value: brand.id
            })) || []),
            { label: '+ Add new brand', value: 'add_new' }
          ]}
          placeholder='Select or add a brand'
          value={activeBrandId || undefined}
          onChange={(key) => {
            if (key === 'add_new') {
              setBrandModalState('create');
            } else {
              setActiveBrandId(key as string);
            }
          }}
        />
      </div>
    </>
  );
}
