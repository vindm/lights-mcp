'use client';
import React, { useMemo, useState } from 'react';
import { ArrowRightOnRectangleIcon, PlusIcon } from '@heroicons/react/24/outline';
import {
  AvatarInitials,
  Dropdown,
  DropdownMenu,
  DropdownProps,
  IMenuItemsGroup
} from '#/packages/ui';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import CreateWorkspaceModal from './CreateWorkspaceModal/CreateWorkspaceModal';
import { useRouter } from 'next/navigation';
import { useWorkspacesQuery } from '#/src/queries/useWorkspacesQuery';

type WorkspaceDropdownProps = Omit<DropdownProps, 'button'> & {
  disableOptions?: boolean;
};
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { disableOptions, ...rest } = props;
  const navigate = useRouter();

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);
  const { data } = useWorkspacesQuery({});

  const [workspace, setWorkspace] = useWorkspace();

  const menuItems = useMemo(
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
                <AvatarInitials size={'sm'} name={it?.name} className='bg-gray-400' />
              ),
              onClick: () => {
                navigate.replace('/');
                setWorkspace(it);
              }
            })) || [])
          ]
        },
        {
          items: [
            {
              icon: <PlusIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />,
              label: 'Create workspace',
              onClick: () => setCreateWorkspaceModalOpen(true)
            },
            {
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
        withChevron
        type={'menu'}
        color={'tertiary'}
        width={'212px'}
        wFull
        icon={
          workspace?.logo || (
            <AvatarInitials size={'sm'} name={workspace?.name} className='bg-gray-400' />
          )
        }
        iconProps={{ className: 'rounded-full' }}
        label={workspace?.name || 'Select Workspace'}
      >
        <DropdownMenu groups={menuItems} />
      </Dropdown>
    </>
  );
}
