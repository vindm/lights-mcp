'use client';
import { ChevronLeftIcon, PlusIcon } from '@heroicons/react/20/solid';
import { ChartBarIcon, ViewColumnsIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useContentItems } from '#/packages/content-items/hooks/useContentItems';
import { useCreateContentItems } from '#/packages/content-items/hooks/useCreateContentItems';
import { isFolderContentItem } from '#/packages/content-items/utils/type';
import { Button, Dropdown, DropdownMenu, IMenuItemsGroup } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const ReportMenuHeader: React.FC<{ openFolder: (id: string) => void }> = ({
  openFolder
}) => {
  const [workspace] = useWorkspace();
  const { contentItemsRootId, contentItems } = useContentItems({});
  const navigate = useRouter();
  const [dropOpened, setDropOpened] = useState(false);
  const [creatingReport, setCreatingReport] = useState(false);
  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    onCreated: (data) => {
      navigate.push(`/${isFolderContentItem(data) ? 'board' : 'report'}/${data.id}`);
    }
  });

  const dropdownItemGroups = [
    !creatingReport
      ? {
          items: [
            // {
            //   id: 'create-report',
            //   'data-testid': 'create-report-in-board-global',
            //   icon: ChartBarIcon,
            //   label: 'Create report',
            //   onClick: () => {
            //     setCreatingReport(true);
            //   }
            // },
            {
              id: 'create-board',
              'data-testid': 'create-board-global',
              icon: ViewColumnsIcon,
              label: 'Create board',
              onClick: () => {
                createContentItem({ isFolder: true, parentId: contentItemsRootId });
              }
            }
          ]
        }
      : undefined,
    creatingReport
      ? {
          header: (
            <div className='flex items-center gap-1 -ml-2'>
              <Button
                size={'xs'}
                color={'neutral'}
                weight={'ghost'}
                icon={ChevronLeftIcon}
                className={'p-0 text-gray-500'}
                noBorder
                onClick={() => {
                  setCreatingReport(false);
                }}
              />
              <span>Parent board</span>
            </div>
          ),
          items: contentItems
            .filter((it) => isFolderContentItem(it))
            .sort((a, b) => (a?.updatedAt > b?.updatedAt ? -1 : 1))
            .map((it) => {
              return {
                id: it.id,
                label: <span className='max-w-40 truncate px-3'>{it.name || 'Untitled'}</span>,
                onClick: () => {
                  openFolder(it.id);
                  createContentItem({ isFolder: false, parentId: it.id });
                }
              };
            })
        }
      : undefined
  ].filter(Boolean);

  return (
    <div className='flex items-center justify-between sticky top-0 left-0 bg-neutral-1 z-20 group'>
      <h3 className={'text-sm font-semibold text-gray-500 mx-2'}>Boards</h3>
      <Dropdown
        size={'sm'}
        type={'menu'}
        color={'neutral'}
        weight={'ghost'}
        open={dropOpened}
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
        onOpenChange={(open) => {
          if (!open) {
            setCreatingReport(false);
          }

          setDropOpened(open);
        }}
      >
        <DropdownMenu groups={dropdownItemGroups as IMenuItemsGroup[]} />
      </Dropdown>
    </div>
  );
};
