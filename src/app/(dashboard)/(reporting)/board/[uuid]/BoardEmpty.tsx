'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React from 'react';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';

export const BoardEmpty: React.FC<{ id?: string }> = ({ id }) => {
  const navigate = useRouter();

  return (
    <div className='flex flex-col items-center justify-center gap-2 h-[65vh]'>
      <EmptyScreen
        title={'This board is empty'}
        subtitle={'Add a report to start getting insights into your creative performance.'}
        Icon={ViewColumnsIcon}
        buttonLabel={'Add report'}
        buttonOnClick={() => {
          navigate.push(`/report/draft?parentId=${id}`);
        }}
        buttonProps={{
          icon: PlusIcon
        }}
        className='-mt-[15vh]'
      />
    </div>
  );
};
