'use client';

import { ArrowRightStartOnRectangleIcon, PlusIcon } from '@heroicons/react/20/solid';
import { ChevronDoubleLeftIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import React, { Key, useCallback, useContext, useMemo, useState } from 'react';
import {
  AvatarInitials,
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  MenuSearchEmptyResult,
  Skeleton,
  Spinner,
  classNames,
  hashToId,
  useDropdownMenu
} from '#/packages/ui';
import { useTheme } from '#/packages/ui/src/hooks/useTheme';
import { useWorkspacesQuery } from '#/packages/workspace/queries/useWorkspacesQuery';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import {
  setWorkspaceBelongsToUserCookie,
  setWorkspaceCreatedAtCookie,
  setWorkspaceIdCookie
} from '#/src/libs/session/workspace/WorkspaceProvider';
import CreateWorkspaceModal from './CreateWorkspaceModal';

type WorkspaceDropdownProps = Omit<DropdownProps, 'button' | 'children'> & {
  disableOptions?: boolean;
  toggleSidebar?: () => void;
};
export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { toggleSidebar, ...rest } = props;
  const navigate = useRouter();
  const { sidebarWidth = 0, setSidebarOpen } = useContext(LayoutContext) || {};

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  const [queryEnabled, setQueryEnabled] = useState(false);
  const handleOpenChange = useCallback(() => setQueryEnabled(true), [setQueryEnabled]);

  const { data, isLoading: isWorkspacesLoading } = useWorkspacesQuery({
    enabled: queryEnabled
  });

  const [workspace, setWorkspace, isLoading] = useWorkspace();

  const { themeSwitchMenu } = useTheme();

  const menuItems = useMemo<IMenuItem[]>(
    () =>
      data?.map((it) => ({
        id: it.id,
        label: it.name,
        icon: it.logo ? (
          <img alt={it.name} src={it.logo} className='h-4 w-4 rounded-full' />
        ) : (
          <AvatarInitials id={hashToId(it.id)} size={'sm'} name={it?.name} />
        )
      })) || [],
    [data]
  );

  const {
    open,
    groups,
    setValue,
    filter,
    hiddenKeys,
    selectedKeys,
    disabledKeys,
    onOpenChange,
    onFilterChange,
    sort
  } = useDropdownMenu({
    options: menuItems,
    value: workspace?.id,
    onOpenChange: queryEnabled ? undefined : handleOpenChange,
    onChange: useCallback(
      (key: Key | Key[]) => {
        Array.isArray(key) && (key = key[0]);

        setSidebarOpen?.(false);

        const workspace = data?.find((workspace) => workspace.id === key);

        if (workspace) {
          setWorkspaceIdCookie(workspace.id);
          setWorkspaceCreatedAtCookie(workspace.createdAt);
          setWorkspaceBelongsToUserCookie(true);

          window.location.replace('/');
        }
      },
      [setSidebarOpen, setWorkspace, data, navigate]
    )
  });

  const finalGroups = useMemo(
    () => [
      ...groups,
      {
        className: 'sticky bottom-0 bg-white border-t pt-1',
        separator: null,
        static: true,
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
          themeSwitchMenu,
          {
            id: 'sign-out',
            icon: (
              <ArrowRightStartOnRectangleIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />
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
    ],
    [groups, themeSwitchMenu]
  );

  return (
    <>
      <CreateWorkspaceModal show={createWorkspaceModalOpen} setOpen={setCreateWorkspaceModalOpen} />
      <Skeleton active={isLoading}>
        <div className='relative'>
          <Button
            onClick={() => toggleSidebar?.()}
            className='opacity-0 w-8 h-8 group:opacity-100 transition-opacity absolute z-10 right-0 top-0 bottom-0 m-auto bg-transparent border-transparent hover:bg-black/5'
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
                props.buttonClassName,
                !open && 'hover:bg-black/5'
              )
            }}
            type={'menu'}
            weight={'inline'}
            color={'neutral'}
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
            onOpenChange={onOpenChange}
            iconProps={{ className: 'rounded-sm' }}
            containerClassName={'w-full'}
          >
            {(data?.length || 0) > 5 || isWorkspacesLoading ? (
              <DropdownMenuSearchField
                autoFocus={open}
                value={filter}
                placeholder={'Search workspace...'}
                aria-label={'Search workspace'}
                onChange={(e) => onFilterChange(e?.target?.value)}
              />
            ) : null}
            <DropdownMenu
              groups={finalGroups}
              autoFocus={false}
              selectedKeys={selectedKeys}
              disabledKeys={disabledKeys}
              hiddenKeys={hiddenKeys}
              selectionMode={'single'}
              emptyList={
                filter ? (
                  <MenuSearchEmptyResult label={'No workspaces found'} />
                ) : isWorkspacesLoading ? (
                  <div className={'flex items-center justify-start gap-2.5 w-full py-2 px-4'}>
                    <Spinner size={'md'} className={'grow-0 w-auto'} />{' '}
                    <span className={'flex flex-1 text-xs'}>Loading...</span>
                  </div>
                ) : (
                  'No workspaces found'
                )
              }
              truncate={10}
              sortFn={sort}
              onAction={setValue as (key: Key | Key[]) => void}
              dependencies={[finalGroups, selectedKeys, disabledKeys, hiddenKeys, filter, setValue]}
            />
          </Dropdown>
        </div>
      </Skeleton>
    </>
  );
}
