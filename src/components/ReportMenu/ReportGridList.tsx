'use client';

import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useCallback } from 'react';
import { GridList } from 'react-aria-components';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Button, Skeleton } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { useDnd } from './hooks/useDnd';
import { useReportContentItems } from './hooks/useReportContentItems';
import { ReportItem } from './ReportItem';
import styles from './styles.module.css';

export const ReportGridList: React.FC<{
  displayTopShadow: boolean;
  openedFolders: Record<string, boolean>;
}> = ({ displayTopShadow, openedFolders }) => {
  const [workspace] = useWorkspace();
  const navigate = useRouter();

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'report-menu',
    onCreated: useCallback((data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }, [])
  });

  const { dragAndDropHooks, dropFolderBackgroundId } = useDnd({ openedFolders });
  const { reportContentItems, isContentItemsLoading } = useReportContentItems({
    openedFolders,
    dropFolderBackgroundId
  });

  if (isContentItemsLoading) {
    return (
      <div className='gap-2 flex flex-col mx-2 mt-1'>
        {[...Array(4).keys()].map((i) => (
          <Skeleton active key={i}>
            <div className={`w-full h-8`} />
          </Skeleton>
        ))}
      </div>
    );
  }

  if (
    reportContentItems?.length === 0 &&
    workspace?.adsAccount?.length &&
    workspace?.adsAccount?.length > 0
  ) {
    return (
      <Button
        size={'sm'}
        weight={'ghost'}
        color={'neutral'}
        noBorder
        isStatic={isContentItemCreating}
        isLoading={isContentItemCreating}
        icon={PlusIcon}
        onClick={() => {
          createContentItem({ isFolder: true });
        }}
      >
        Add a board
      </Button>
    );
  }

  return (
    <div className={styles.listBox}>
      {displayTopShadow && (
        <div className={'sticky z-50 top-5 overflow-y-visible h-1'}>
          <div
            className={
              'h-4 w-full bg-gradient-to-t from-transparent via-secondary-100 to-secondary-100 via-75%'
            }
          />
        </div>
      )}
      <GridList
        aria-label='Reports Sidebar'
        selectionMode='single'
        items={reportContentItems}
        dragAndDropHooks={dragAndDropHooks}
        data-userflow-id='sidebar-reports-list'
      >
        {(item) => {
          return <ReportItem key={item.id} {...item} />;
        }}
      </GridList>
    </div>
  );
};
