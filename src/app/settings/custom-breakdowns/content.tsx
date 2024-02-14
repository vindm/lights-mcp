'use client';
import React, { useCallback } from 'react';
import { Spinner } from '#/packages/ui';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useCustomBreakdownQuery } from '#/src/queries/useBreakdownsQuery';

export function PageContent() {
  const { data, isLoading, isSuccess } = useCustomBreakdownQuery();

  return (
    <div className='h-screen bg-white'>
      <PageHeader
        title={'Custom breakdowns'}
        subtitle={'Break down your naming conventions into attributes'}
      />
      {isLoading && <Spinner />}
    </div>
  );
}
