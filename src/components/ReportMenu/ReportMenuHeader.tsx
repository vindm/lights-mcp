'use client';

import { PlusIcon } from '@heroicons/react/20/solid';
import { ChartBarIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ContentItem } from '#/packages/content-item';
import { useBoardParentsDropMenu } from '#/packages/content-item/hooks/useBoardParentsDropMenu';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Dropdown, DropdownMenu, IMenuItemsGroup } from '#/packages/ui';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export enum DropdownItemGroupsId {
  CREATE_REPORT = 'create-report',
  CREATE_BOARD = 'create-board'
}

export const ReportMenuHeader: React.FC = () => {
  const [workspace, , isLoading] = useWorkspace();
  const { contentItemsRootId, sidebarContentItems } = useContentItems({});

  const navigate = useRouter();
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');
  const { setBoardParents, isBoardParents, boardParents, hiddenKeys } = useBoardParentsDropMenu({
    defaultHiddenKeys: Object.values(DropdownItemGroupsId),
    setDropOpened
  });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'report-menu-root',
    onCreated: useCallback(
      (data: ContentItem) => {
        navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
        setDropOpened(false);
      },
      [navigate]
    ),
    onReject: useCallback(() => {
      setDropOpened?.(false);
    }, [])
  });

  const dropdownItemGroups = useMemo(
    () => [
      {
        items: [
          {
            id: DropdownItemGroupsId.CREATE_REPORT,
            'data-testid': 'create-report-in-board-global',
            icon: ChartBarIcon,
            label: 'Create report',
            onClick: () => {
              setBoardParents(true);
            }
          },
          {
            id: DropdownItemGroupsId.CREATE_BOARD,
            'data-testid': 'create-board-global',
            icon: ViewColumnsIcon,
            label: 'Create board',
            onClick: () => {
              createContentItem({ isFolder: true, parentId: contentItemsRootId });
            }
          }
        ]
      },
      boardParents
    ],
    [boardParents, contentItemsRootId, createContentItem, setBoardParents]
  );

  const hasAdAccounts = workspace?.adsAccount?.length && workspace?.adsAccount?.length > 0;

  return (
    <>
      <div className='flex items-center justify-between sticky top-0 left-0 bg-secondary-100 z-20 group'>
        <h3 className={'text-sm font-normal text-dark-700 mx-2'}>Boards</h3>
        {hasAdAccounts ? (
          <Dropdown
            size={'sm'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            isLoading={isContentItemCreating}
            icon={PlusIcon}
            buttonProps={{
              noBorder: true,
              className: 'flex items-center text-primary-800 mr-[6px] p-0.5',
              'data-testid': 'create-board-button'
            }}
            open={dropOpened}
            onOpenChange={(open) => {
              if (open && isBoardParents) {
                setBoardParents(false);
              }

              if (currentKey.current === DropdownItemGroupsId.CREATE_REPORT) {
                setDropOpened(true);
                currentKey.current = '';
              } else {
                setDropOpened(open);
              }
            }}
            controlled
            actions={[]}
          >
            <DropdownMenu
              selectedKeys={[]}
              hiddenKeys={hiddenKeys}
              groups={dropdownItemGroups as IMenuItemsGroup[]}
              onAction={(key) => {
                currentKey.current = key.toString();
              }}
            />
          </Dropdown>
        ) : null}
      </div>
      {hasAdAccounts || isLoading || sidebarContentItems.length > 0 ? null : (
        <div className='mx-2 my-2 text-gray-500 text-xs leading-normal'>
          You don't have any board yet.
          <br />
          <Link
            href={`/settings/datasources`}
            className='font-medium hover:text-gray-600 transition-colors after:w-full after:h-full after:block after:absolute relative after:top-0 after:bg-[linear-gradient(currentColor,currentColor)] after:opacity-40 after:bg-[length:100%_1.3px] after:bg-bottom after:bg-no-repeat after:transition-[background] after:duration-300 hover:after:bg-[length:0%_1.3px] group-hover:after:bg-[length:0%_1.3px]'
          >
            Connect an ad account first
          </Link>
          .
        </div>
      )}
    </>
  );
};
