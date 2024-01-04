'use client';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { init } from 'emoji-mart';
import data from '@emoji-mart/data';
import { PlusIcon } from '@heroicons/react/24/solid';
import { Tree, NodeModel, MultiBackend, getBackendOptions } from '@minoru/react-dnd-treeview';
import { DndProvider } from 'react-dnd';
import {
  useCreateContentItem,
  useGetContentItems,
  useUpdateContentItemChildren
} from '../../api/contentItem';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { ContentItemUpdateModal } from './ContentItemUpdateModal';
import { ContentItemDeleteModal } from './ContentItemDeleteModal';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';
import { usePathname, useRouter } from 'next/navigation';
import { DropdownButtonsMenu } from '../../components/Dropdown';
import { ReportMenuItem } from './ReportMenuItem';
import { Placeholder } from './Placeholder';
import { findChangedParents, findChangedParent, mapToTree, getInitialOpen } from './utils';
import { Skeleton } from '../../components/Skeleton/Skeleton';
import { useAnalytics } from '../../app/analytics';

init({ data });

export default function ReportMenu() {
  const [workspace] = useWorkspace();
  const navigate = useRouter();
  const pathname = usePathname();
  const analytics = useAnalytics();
  const [openRenameModal, setOpenRenameModal] = useState<null | any>(null);
  const [openDeleteModal, setOpenDeleteModal] = useState<null | any>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<NodeModel['id'] | null>();
  const [tree, setTree] = useState<NodeModel<ContentItemTreeItem>[]>([]);
  const [prevPathname, setPrevPathname] = useState<string>('');
  const [initialOpen, setInitialOpen] = useState<(string | number)[]>();

  const { mutate: updateChildren } = useUpdateContentItemChildren();
  const { data: contentItems = [], isLoading, isSuccess } = useGetContentItems(workspace!.id!);

  const { mutateAsync: createContentItem, isLoading: isLoadingCreateContentItem } =
    useCreateContentItem((data) => {
      if (!data.isFolder) {
        navigate.push('/report/' + data.id);
      } else {
        analytics.track('contentItem.create', data);
      }
    });

  const rootId = useMemo(
    () => contentItems.filter((it) => it.isRoot).map((it) => it.id)[0],
    [contentItems]
  );
  const treeMap = useMemo(
    () =>
      mapToTree(
        {
          createContentItem,
          setOpenDeleteModal,
          setOpenRenameModal
        },
        pathname,
        contentItems
      ),
    [contentItems, pathname, createContentItem, setOpenDeleteModal, setOpenRenameModal]
  );

  const createOptions = [
    {
      label: 'New report',
      key: 'nr',
      onClick: () => createContentItem({ isFolder: false, parentId: rootId })
    },
    {
      label: 'New folder',
      key: 'nf',
      onClick: () => createContentItem({ isFolder: true, parentId: rootId })
    }
  ];

  const handleDrop = useCallback(
    (newTree: NodeModel<ContentItemTreeItem>[]) => {
      const changedItem = findChangedParents(tree, newTree);
      if (changedItem) {
        if (changedItem.oldParentId && changedItem.oldParentChildren) {
          updateChildren({
            contentItemId: changedItem.oldParentId,
            children: changedItem.oldParentChildren
          });
        }
        updateChildren({
          contentItemId: changedItem.newParentId,
          children: changedItem.newParentChildren
        });
      }
      setTree(newTree);
    },
    [tree, updateChildren]
  );

  useEffect(() => {
    if (tree.length && selectedNodeId && !initialOpen) {
      setInitialOpen(getInitialOpen(tree, selectedNodeId, rootId));
    }
  }, [tree, selectedNodeId, initialOpen, rootId]);

  useEffect(() => {
    if (isSuccess && !rootId) {
      createContentItem({ isRoot: true, isFolder: true });
    }
  }, [isSuccess, rootId]);

  useEffect(() => {
    if (isSuccess && !isLoading) {
      if (tree.length !== treeMap.length) {
        const changedParent = findChangedParent(tree, treeMap);
        if (changedParent?.newParentId && changedParent?.newParentChildren) {
          updateChildren({
            contentItemId: changedParent.newParentId,
            children: changedParent.newParentChildren
          });
        }
      }
      setTree(treeMap);
    }
  }, [contentItems]);

  useEffect(() => {
    const prevId = prevPathname.startsWith('/report/') ? prevPathname.split('/report/')[1] : null;
    const currentId = pathname.startsWith('/report/') ? pathname.split('/report/')[1] : null;
    if (prevId != currentId) {
      setPrevPathname(pathname);
      setSelectedNodeId(currentId);
    }
  }, [pathname, contentItems]);

  if (isLoading || !rootId) {
    return (
      <div className='px-6'>
        <Skeleton width={'128px'} className={'mb-6'} />
        <div className={'flex flex-col gap-y-2'}>
          <Skeleton wFull />
          <Skeleton wFull />
          <Skeleton wFull />
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-grow-1 flex-shrink-1 h-full flex-col'>
      {openRenameModal && (
        <ContentItemUpdateModal item={openRenameModal} onClose={() => setOpenRenameModal(null)} />
      )}
      {openDeleteModal && (
        <ContentItemDeleteModal item={openDeleteModal} onClose={() => setOpenDeleteModal(null)} />
      )}
      <div className='flex pb-4 px-6'>
        <DropdownButtonsMenu
          color={'primary'}
          disabled={!workspace?.adsAccount?.length}
          isStatic={isLoadingCreateContentItem}
          isLoading={isLoadingCreateContentItem}
          width={'212px'}
          icon={PlusIcon}
          label={'New report'}
          items={createOptions}
        />
      </div>
      <div className='overflow-y-auto pb-2 px-6'>
        <DndProvider backend={MultiBackend} options={getBackendOptions()}>
          <div>
            <Tree
              tree={tree}
              rootId={rootId}
              render={(node: NodeModel<ContentItemTreeItem>, { depth, isOpen, onToggle }) => (
                <ReportMenuItem
                  node={node}
                  depth={depth}
                  isOpen={isOpen}
                  isSelected={selectedNodeId === node.id}
                  onToggle={onToggle}
                  onSelect={(id) => setSelectedNodeId(id)}
                />
              )}
              sort={false}
              insertDroppableFirst={false}
              dropTargetOffset={5}
              placeholderRender={(node: NodeModel<ContentItemTreeItem>, { depth }) => (
                <Placeholder node={node} depth={depth} />
              )}
              onDrop={handleDrop}
              canDrop={(_, { dragSource, dropTargetId }) => {
                if (dragSource?.parent === dropTargetId) {
                  return true;
                }
              }}
              classes={{
                root: 'h-full rounded-md',
                listItem: 'rounded-md',
                draggingSource: 'opacity-30 rounded-md',
                dropTarget: 'bg-primary-5/10 rounded-md',
                placeholder: 'relative'
              }}
              initialOpen={initialOpen}
            />
          </div>
        </DndProvider>
      </div>
    </div>
  );
}
