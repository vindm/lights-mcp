'use client';
import { ArrowRightOnRectangleIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { useContext, useMemo, useState } from 'react';
import {
  AvatarInitials,
  Dropdown,
  DropdownMenu,
  DropdownMenuProps,
  DropdownProps,
  IMenuItemsGroup
} from '#/packages/ui';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';
import { hashToId } from '#/src/utils/hashToId';
import CreateWorkspaceModal from './CreateWorkspaceModal';

type WorkspaceDropdownProps = Omit<DropdownProps, 'button' | 'children'> & {
  disableOptions?: boolean;
};
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { disableOptions, ...rest } = props;
  const navigate = useRouter();

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);
  const { data } = useWorkspacesQuery({});

  const [workspace, setWorkspace] = useWorkspace();
  const { setSidebarOpen } = useContext(LayoutContext);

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
              onClick: () => setCreateWorkspaceModalOpen(true)
            },
            {
              id: 'sign-out',
              icon: (
                <ArrowRightOnRectangleIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />
              ),
              label: 'Sign out',
              onClick: () => {
                navigate.push('/logout');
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
      <Dropdown
        {...rest}
        buttonProps={{ 'data-test-id': 'user-menu-btn' }}
        withChevron
        type={'menu'}
        color={'tertiary'}
        width={'212px'}
        wFull
        icon={
          <AvatarInitials
            size={'sm'}
            id={hashToId(workspace?.id)}
            name={workspace?.name}
            picture={workspace?.logo}
          />
        }
        iconProps={{ className: 'rounded-full' }}
        label={workspace?.name || 'Select Workspace'}
      >
        <DropdownMenu groups={menuItems} />
      </Dropdown>
    </>
  );
}
