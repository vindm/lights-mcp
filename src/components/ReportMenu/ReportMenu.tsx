'use client';
import { PlusIcon } from '@heroicons/react/24/solid';
import { MultiBackend, NodeModel, Tree, getBackendOptions } from '@minoru/react-dnd-treeview';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { useAnalytics } from '#/packages/analytics';
import { Dropdown, DropdownMenu, Skeleton } from '#/packages/ui';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useContentItems } from '#/src/hooks/useContentItems';
import { useUpdateContentItemChildren } from '#/src/queries/useContentItemMutation';
import { ContentItemDeleteModal } from './ContentItemDeleteModal';
import { ContentItemUpdateModal } from './ContentItemUpdateModal';
import { Placeholder } from './Placeholder';
import { ReportMenuItem } from './ReportMenuItem';
import { findChangedParent, findChangedParents, getInitialOpen, mapToTree } from './utils';
import { ContentItemTreeItem } from '../../types/ContentItemTreeItem';

export default function ReportMenu(props) {
  const [workspace] = useWorkspace();
  const { adAccountsCount = workspace?.adsAccount?.length } = props;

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
  const { setSidebarOpen } = useContext(LayoutContext);

  const [inited, setInited] = useState(false);
  useEffect(() => setInited(true), []);

  const {
    contentItems,
    contentItemsRootId,
    isContentItemsLoading,
    isContentItemsLoaded,
    createContentItem,
    isContentItemCreating
  } = useContentItems({
    onCreated: (data) => {
      setSidebarOpen(false);
      if (!data.isFolder) {
        navigate.push('/report/' + data.id);
      } else {
        analytics.track('contentItem.create', data);
      }
    },
    enabled: Boolean(adAccountsCount > 0)
  });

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
      id: 'nr',
      label: 'New report',
      onClick: () => createContentItem({ isFolder: false })
    },
    {
      id: 'nf',
      label: 'New folder',
      onClick: () => createContentItem({ isFolder: true })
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
    if (!tree.length || initialOpen) {
      return;
    }

    let nextInitialOpen = null;

    if (selectedNodeId) {
      nextInitialOpen = getInitialOpen(tree, selectedNodeId, contentItemsRootId);
    } else {
      // set first folder as open
      const firstLevelItems = tree.filter((item) => item.parent === contentItemsRootId);
      const firstLevelFirstFolderItemIndex = firstLevelItems.findIndex(
        (item) => item.data.isFolder
      );

      if (firstLevelFirstFolderItemIndex >= 0 && firstLevelFirstFolderItemIndex < 5) {
        const firstLevelFirstFolderItem = firstLevelItems[firstLevelFirstFolderItemIndex];
        nextInitialOpen = [firstLevelFirstFolderItem.id];
      }
    }

    if (nextInitialOpen) {
      setInitialOpen(nextInitialOpen);
    }
  }, [tree, selectedNodeId, initialOpen, contentItemsRootId]);

  useEffect(() => {
    if (isContentItemsLoaded && !contentItemsRootId) {
      createContentItem({ isRoot: true, isFolder: true });
    }
  }, [isContentItemsLoaded, contentItemsRootId]);

  useEffect(() => {
    if (isContentItemsLoaded && !isContentItemsLoading) {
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

  return (
    <div className='flex flex-grow-1 flex-shrink-1 h-full flex-col'>
      {openRenameModal && (
        <ContentItemUpdateModal item={openRenameModal} onClose={() => setOpenRenameModal(null)} />
      )}
      {openDeleteModal && (
        <ContentItemDeleteModal item={openDeleteModal} onClose={() => setOpenDeleteModal(null)} />
      )}
      <div className='flex pb-4 px-6'>
        <Dropdown
          size={'md'}
          type={'menu'}
          color={'secondary'}
          disabled={!adAccountsCount}
          isStatic={isContentItemCreating}
          isLoading={isContentItemCreating}
          width={'212px'}
          icon={PlusIcon}
          label={'New report'}
          tip={
            !adAccountsCount
              ? {
                  content: 'You need to connect your ad accounts first',
                  place: 'bottom'
                }
              : null
          }
          buttonProps={{
            'data-userflow-id': 'new-report-button'
          }}
        >
          <DropdownMenu items={createOptions} />
        </Dropdown>
      </div>
      <div className='overflow-y-auto pb-2 px-6' data-userflow-id='sidebar-reports'>
        {!adAccountsCount ? null : !inited || isContentItemsLoading || !contentItemsRootId ? (
          <div className={'flex flex-col gap-y-2 mt-2'}>
            {new Array(3).fill('').map((_, i) => (
              <Skeleton key={i} wFull />
            ))}
          </div>
        ) : (
          <DndProvider backend={MultiBackend} options={getBackendOptions()}>
            <div>
              <Tree
                tree={tree}
                rootId={contentItemsRootId}
                render={(
                  node: NodeModel<ContentItemTreeItem>,
                  { depth, isOpen, onToggle, handleRef, containerRef }
                ) => (
                  <ReportMenuItem
                    ref={handleRef}
                    node={node}
                    depth={depth}
                    isOpen={isOpen}
                    isSelected={selectedNodeId === node.id}
                    onToggle={onToggle}
                    onSelect={() => {
                      setSidebarOpen(false);
                      setSelectedNodeId(node.id);
                    }}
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
                  const dropItem = contentItems.find((item) => item.id === dropTargetId);
                  return dropItem?.isFolder || dropItem?.isRoot || false;
                }}
                canDrag={() => true}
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
        )}
      </div>
    </div>
  );
}
