'use client';

import { PlusIcon } from '@heroicons/react/20/solid';
import { ChartBarIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useMemo, useRef, useState } from 'react';
import { useBoardParentsDropMenu } from '#/packages/content-item/hooks/useBoardParentsDropMenu';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-item/utils/type';
import { Dropdown, DropdownMenu } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

enum DropdownItemGroupsId {
  CREATE_REPORT = 'create-report',
  CREATE_BOARD = 'create-board'
}

export const ReportMenuHeader: React.FC = () => {
  const [workspace] = useWorkspace();
  const { contentItemsRootId } = useContentItems({});
  const navigate = useRouter();
  const [dropOpened, setDropOpened] = useState(false);
  const currentKey = useRef<string>('');
  const { setBoardParents, isBoardParents, boardParents, hiddenKeys } = useBoardParentsDropMenu({
    defaultHiddenKeys: Object.values(DropdownItemGroupsId)
  });

  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'report-menu-root',
    onCreated: (data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
      setDropOpened(false);
    }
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

  return (
    <div className='flex items-center justify-between sticky top-0 left-0 bg-neutral-1 z-20 group'>
      <h3 className={'text-sm font-semibold text-gray-500 mx-2'}>Boards</h3>
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'neutral'}
        weight={'ghost'}
        isLoading={isContentItemCreating}
        disabled={!(workspace?.adsAccount?.length && workspace?.adsAccount?.length > 0)}
        icon={PlusIcon}
        buttonProps={{
          noBorder: true,
          className: 'flex items-center text-gray-500 mr-0.5',
          'data-testid': 'create-board-button'
        }}
        tip={
          !(workspace?.adsAccount?.length && workspace?.adsAccount?.length > 0) &&
          `Connect your ad accounts first`
        }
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
      >
        <DropdownMenu
          selectedKeys={[]}
          hiddenKeys={hiddenKeys}
          groups={dropdownItemGroups}
          onAction={(key) => {
            currentKey.current = key.toString();
          }}
        />
      </Dropdown>
    </div>
  );
};
