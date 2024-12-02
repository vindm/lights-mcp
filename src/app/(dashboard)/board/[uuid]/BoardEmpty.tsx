'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { Button } from '#/packages/ui';

export const BoardEmpty: React.FC<{ id?: string }> = ({ id }) => {
  const navigate = useRouter();

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'empty-board',
    onCreated: useCallback((data) => {
      navigate.push(`/report/${data.id}`);
    }, [])
  });

  return (
    <div className='flex flex-col items-center justify-center gap-2 h-[50vh]'>
      <span className='text-sm text-gray-600'>There's nothing. Yet.</span>
      <Button
        icon={PlusIcon}
        color={'primary'}
        isLoading={isContentItemCreating}
        isStatic={isContentItemCreating}
        size={'xl'}
        onClick={() => {
          createContentItem({ isFolder: false, parentId: id });
        }}
      >
        Create report
      </Button>
    </div>
  );
};
