'use client';
import { useMemo, useState } from 'react';
import { ArrowRightOnRectangleIcon, PlusIcon } from '@heroicons/react/24/outline';
import CreateWorkspaceModal from './CreateWorkspaceModal/CreateWorkspaceModal';
import { useGetWorkspaces } from '#/src/api/workspace';
import { useWorkspace } from '../../context/session/hooks/useWorkspace';
import { useCognitoLogout } from '../../context/session/hooks/useCognitoLogout';
import DropdownButtonsMenu, {
  DropdownButtonsMenuProps
} from '#/src/components/Dropdown/DropdownButtonsMenu';
import { DropdownMenuSeparatorPlaceholder } from '#/src/components/Dropdown';
import AvatarInitials from '../AvatarInitials';

type WorkspaceDropdownProps = Omit<DropdownButtonsMenuProps, 'items' | 'button'> & {
  disableOptions?: boolean;
};
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { disableOptions, ...rest } = props;

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);
  const { data } = useGetWorkspaces();
  const logout = useCognitoLogout();

  const [workspace, setWorkspace] = useWorkspace();

  const menuItems: DropdownButtonsMenuProps['items'] = useMemo(
    () =>
      [
        ...(data?.map((it) => ({
          label: it.name,
          icon: it.logo ? (
            <img src={it.logo} className='h-4 w-4 rounded-full' />
          ) : (
            <AvatarInitials size={'sm'} name={it?.name} className='bg-gray-400' />
          ),
          onClick: () => setWorkspace(it)
        })) || []),
        DropdownMenuSeparatorPlaceholder,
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
          onClick: logout
        }
      ].filter(Boolean),
    [disableOptions, logout, data]
  );

  return (
    <>
      <CreateWorkspaceModal show={createWorkspaceModalOpen} setOpen={setCreateWorkspaceModalOpen} />
      <DropdownButtonsMenu
        {...rest}
        withChevron
        width={'201px'}
        wFull
        color={'tertiary'}
        iconProps={{ className: 'rounded-full' }}
        icon={
          workspace?.logo || (
            <AvatarInitials size={'sm'} name={workspace?.name} className='bg-gray-400' />
          )
        }
        label={workspace?.name || 'Select Workspace'}
        items={menuItems}
      />
    </>
  );
}
