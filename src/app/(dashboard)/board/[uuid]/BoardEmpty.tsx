'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React from 'react';
import { ContentItem } from '#/packages/content-item';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';

export const BoardEmpty: React.FC<{ id?: string }> = ({ id }) => {
  const navigate = useRouter();

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'empty-board',
    onCreated: (data: ContentItem) => navigate.push(`/report/${data.id}`)
  });

  return (
    <div className='flex flex-col items-center justify-center gap-2 h-[50vh]'>
      <EmptyScreen
        title={'This board is empty'}
        subtitle={'Add a report to start getting insights into your creative performance.'}
        Icon={ViewColumnsIcon}
        buttonLabel={'Add report'}
        buttonOnClick={() => {
          createContentItem({ isFolder: false, parentId: id });
        }}
        buttonProps={{
          icon: PlusIcon,
          isLoading: isContentItemCreating,
          isStatic: isContentItemCreating
        }}
      />
    </div>
  );
};
