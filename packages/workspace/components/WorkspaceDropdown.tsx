'use client';
import { ArrowRightOnRectangleIcon, ChevronDownIcon, PlusIcon } from '@heroicons/react/20/solid';
import { ChevronDoubleLeftIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useContext, useMemo, useState } from 'react';
import {
  AvatarInitials,
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownProps,
  IMenuItemsGroup,
  Skeleton,
  classNames,
  hashToId,
  useWhyDidYouUpdate
} from '#/packages/ui';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import CreateWorkspaceModal from './CreateWorkspaceModal';

type WorkspaceDropdownProps = Omit<DropdownProps, 'button' | 'children'> & {
  disableOptions?: boolean;
};
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { disableOptions, toggleSidebar, ...rest } = props;
  const navigate = useRouter();
  const [open, setOpen] = useState(false);
  const { sidebarWidth, setSidebarOpen } = useContext(LayoutContext);

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);
  const { data } = useWorkspacesQuery({});

  const [workspace, setWorkspace, isLoading] = useWorkspace();

  const menuItems = useMemo<DropdownMenuProps['groups']>(
    () =>
      [
        {
          items: [
            ...(data?.map((it) => ({
              id: it.id,
              label: it.name,
              icon: it.logo ? (
                <img src={it.logo} className='h-4 w-4 rounded-full' />
              ) : (
                <AvatarInitials id={hashToId(it.id)} size={'sm'} name={it?.name} />
              ),
              onClick: () => {
                setSidebarOpen(false);
                navigate.replace('/');
                setWorkspace(it);
              }
            })) || [])
          ]
        },
        {
          className: 'sticky bottom-0 bg-white border-t pt-1',
          separator: null,
          items: [
            {
              id: 'create-workspace',
              icon: <PlusIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />,
              label: 'Create workspace',
              onClick: () => setCreateWorkspaceModalOpen(true),
              buttonProps: {
                className: 'font-normal'
              }
            },
            {
              id: 'sign-out',
              icon: (
                <ArrowRightOnRectangleIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />
              ),
              label: 'Sign out',
              onClick: () => {
                navigate.push('/logout');
              },
              buttonProps: {
                className: 'font-normal'
              }
            }
          ]
        }
      ].filter(Boolean),
    [disableOptions, data]
  ) as IMenuItemsGroup[];

  return (
    <>
      <CreateWorkspaceModal show={createWorkspaceModalOpen} setOpen={setCreateWorkspaceModalOpen} />
      <Skeleton active={isLoading}>
        <div className='relative'>
          <Button
            onClick={() => toggleSidebar()}
            className='opacity-0 w-8 h-8 group:opacity-100 transition-opacity absolute right-0 top-0 bottom-0 m-auto bg-transparent border-transparent'
            icon={ChevronDoubleLeftIcon}
            color={'secondary'}
            weight={'ghost'}
          />

          <Dropdown
            {...rest}
            size={'lg'}
            buttonProps={{
              'data-test-id': 'user-menu-btn',
              noBorder: true,
              className: classNames(
                'gap-2 py-1.5 px-1.5 pl-2.5 [&>div+div]:justify-start [&>div+div]:gap-0.5',
                props.buttonClassName
              )
            }}
            type={'menu'}
            color={'secondary'}
            weight={'ghost'}
            width={`${sidebarWidth - 24}px`}
            wFull
            withChevron
            icon={
              <AvatarInitials
                size={'sm'}
                id={hashToId(workspace?.id)}
                name={workspace?.name}
                picture={workspace?.logo}
              />
            }
            label={<span className={'truncate'}>{workspace?.name || 'Select Workspace'}</span>}
            open={open}
            onOpenChange={setOpen}
            iconProps={{ className: 'rounded-sm' }}
          >
            <DropdownMenu groups={menuItems} />
          </Dropdown>
        </div>
      </Skeleton>
    </>
  );
}
