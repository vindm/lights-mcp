'use client';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { ContentItemBreadcrumbs } from '#/packages/content-item/components/ContentItemBreadcrumbs';
import { ContentItemDescriptionInput } from '#/packages/content-item/components/ContentItemDescriptionInput';
import { ContentItemNameInput } from '#/packages/content-item/components/ContentItemNameInput';
import { ContentItemTopBar } from '#/packages/content-item/components/ContentItemTopBar';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { Skeleton } from '#/packages/ui';
import { BoardEmpty } from '#/src/app/(dashboard)/(reporting)/board/[uuid]/BoardEmpty';
import { Collection } from '#/src/components/Collection/Collection';
import { EmptyScreen } from '#/src/components/Page/EmptyScreen';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { LogoFooter } from '#/src/components/Page/PageLayout/LogoFooter';

type PageProps = {
  readonly uuid: string;
};

export function DashboardCollection(props: Readonly<PageProps>) {
  const uuid = props.uuid;

  const { contentItemsMap } = useContentItems();
  const { data: contentItem, isLoading } = useContentItemQuery(uuid);
  const updatedAt = contentItem?.updatedAt ? Number(`${contentItem?.updatedAt}000`) : null;

  if (!isLoading && !contentItem) {
    return (
      <EmptyScreen
        title={'Board not found'}
        subtitle={`Looks like this board doesn't exist or is no longer available.`}
        Icon={ExclamationTriangleIcon}
        buttonLabel={'Back to Home'}
        buttonProps={{ to: '/' }}
      />
    );
  }

  const allChildrenMissing = contentItem?.children.every((child) => !contentItemsMap.get(child));

  return (
    <div className='relative flex-1 flex flex-col' data-updated-at={updatedAt}>
      <PageHeader
        breadcrumbs={
          <div className={'flex items-center justify-between bg-white min-h-8 gap-4 w-full'}>
            <ContentItemBreadcrumbs id={uuid} />
            <ContentItemTopBar contentItem={contentItem} isLoading={isLoading} />
          </div>
        }
        title={
          <Skeleton active={isLoading} width={'250px'}>
            <div className={'flex-1 max-w-full'}>
              <ContentItemNameInput contentItem={contentItem} />
            </div>
          </Skeleton>
        }
        subtitle={
          <Skeleton active={isLoading} width={'400px'}>
            <ContentItemDescriptionInput contentItem={contentItem} />
          </Skeleton>
        }
      />

      {contentItem?.children.length && !allChildrenMissing ? (
        <Collection key={contentItem?.id} id={contentItem?.id} />
      ) : (
        <BoardEmpty id={contentItem?.id} />
      )}

      <LogoFooter className='mt-auto mb-0' />
    </div>
  );
}
