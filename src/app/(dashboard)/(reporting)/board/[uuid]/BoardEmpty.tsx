'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { useCreateReport } from '#/packages/content-item/hooks/useCreateReport';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';

export const BoardEmpty: React.FC<{ id?: string }> = ({ id }) => {
  const { createReport } = useCreateReport();

  return (
    <EmptyScreen
      title={'This board is empty'}
      subtitle={'Add a report to start getting insights into your creative performance.'}
      Icon={ViewColumnsIcon}
      buttonLabel={'Add report'}
      buttonOnClick={() => {
        createReport(id);
      }}
      buttonProps={{
        icon: PlusIcon
      }}
    />
  );
};
