'use client';

import React from 'react';
import { Skeleton } from '#/packages/ui/src/components/Skeleton';
import { PageHeader, PageHeaderSubtitle, PageHeaderTitle } from '#/src/components/Page/PageHeader';

export const PageHeaderFallback = () => {
  return (
    <PageHeader
      title={
        <Skeleton active width={'250px'}>
          <PageHeaderTitle>Loading title</PageHeaderTitle>
        </Skeleton>
      }
      subtitle={
        <Skeleton active width={'400px'}>
          <PageHeaderSubtitle>Loading subtitle with some content</PageHeaderSubtitle>
        </Skeleton>
      }
    />
  );
};

export const PageFallback = () => <PageHeaderFallback />;
