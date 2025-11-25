'use client';

import { ArrowRightStartOnRectangleIcon, PlusIcon } from '@heroicons/react/20/solid';
import {
  ChevronDoubleLeftIcon,
  GiftIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';
import { usePathname, useRouter } from 'next/navigation';
import React, { Key, useCallback, useContext, useMemo, useState } from 'react';
import userflow from 'userflow.js';
import { useReadOrganizationWorkspaces } from '#/packages/api/organization/api-organization-workspace';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import {
  AvatarInitials,
  Badge,
  Button,
  Dropdown,
  DropdownMenu,
  DropdownMenuSearchField,
  DropdownProps,
  IMenuItem,
  MenuItemsGroup,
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
import CreateWorkspaceModal from './CreateWorkspaceModal';
import { OrganizationActionsProvider } from './OrganizationActionsProvider';
import { OrganizationSnippet } from './OrganizationSnippet';

type WorkspaceDropdownProps = Omit<DropdownProps, 'button' | 'children'> & {
  disableOptions?: boolean;
  toggleSidebar?: () => void;
};

export default function WorkspaceDropdown(props: WorkspaceDropdownProps) {
  const { toggleSidebar, ...rest } = props;
  const navigate = useRouter();
  const pathname = usePathname();
  const { sidebarWidth = 0, setSidebarOpen } = useContext(LayoutContext) || {};

  const [createWorkspaceModalOpen, setCreateWorkspaceModalOpen] = useState(false);

  const [queryEnabled, setQueryEnabled] = useState(false);
  const handleOpenChange = useCallback(() => setQueryEnabled(true), [setQueryEnabled]);

  const { data, isLoading: isWorkspacesLoading } = useWorkspacesQuery({
    enabled: queryEnabled
  });

  const { data: organizationWorkspaces, isLoading: isOrgWorkspacesLoading } =
    useReadOrganizationWorkspaces();

  const [workspace, setWorkspace, isLoading] = useWorkspace();

  const isLoadingData = isWorkspacesLoading || isOrgWorkspacesLoading;

  const { themeSwitchMenu } = useTheme();

  const menuItems = useMemo<IMenuItem[]>(
    () =>
      data?.map((it) => ({
        id: 'no-organization-' + it.id,
        searchKey: it.name,
        label: (
          <div className='flex items-center gap-2 max-w-full w-full truncate cursor-pointer'>
            <span className='truncate'>{it.name}</span>
            <Badge
              size={'sm'}
              color={it.subscriptionType === SubscriptionType.PROFESSIONAL ? undefined : 'callout'}
              className={'py-0 px-0.5 tracking-wide !leading-tight mt-px cursor-pointer'}
            >
              {it.subscriptionType === SubscriptionType.PROFESSIONAL ? 'PRO' : 'FREE'}
            </Badge>
          </div>
        ),
        icon: it.logo ? (
          <img alt={it.name} src={it.logo} className='h-4 w-4 rounded-full' />
        ) : (
          <AvatarInitials id={hashToId(it.id)} size={'sm'} name={it?.name} />
        )
      })) || [],
    [data]
  );

  const openResourceCenter = useCallback(() => {
    userflow.openResourceCenter();
  }, []);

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

        setWorkspace(workspace || null, {
          redirectTo: pathname.startsWith('/research') ? '/research' : '/',
          belongsToUser: true
        });
      },
      [setSidebarOpen, setWorkspace, data, pathname]
    )
  });

  const organizationWorkspacesGroup = useMemo(() => {
    if (!organizationWorkspaces || organizationWorkspaces.length === 0) {
      return null;
    }

    return {
      className: 'pb-2',
      items: organizationWorkspaces.map((ws) => ({
        id: ws.id,
        searchKey: ws.name,
        label: (
          <div className='flex items-center gap-2 max-w-full w-full truncate cursor-pointer'>
            <span className='truncate'>{ws.name}</span>
            <Badge
              size={'sm'}
              color={ws.subscriptionType === SubscriptionType.PROFESSIONAL ? undefined : 'callout'}
              className={'py-0 px-0.5 tracking-wide !leading-tight mt-px cursor-pointer'}
            >
              {ws.subscriptionType === SubscriptionType.PROFESSIONAL ? 'PRO' : 'FREE'}
            </Badge>
          </div>
        ),
        icon: ws.logo ? (
          <img alt={ws.name} src={ws.logo} className='h-4 w-4 rounded-full' />
        ) : (
          <AvatarInitials id={hashToId(ws.id)} size={'sm'} name={ws?.name} />
        )
      }))
    };
  }, [organizationWorkspaces]);

  const finalGroups = useMemo(
    () => [
      ...(organizationWorkspacesGroup ? [organizationWorkspacesGroup] : []),
      ...groups.map((group) => ({
        ...(group as MenuItemsGroup),
        className: 'pb-2',
        ...(organizationWorkspacesGroup && { header: 'No organization', expanded: true })
      })),
      {
        className: 'sticky bottom-0 bg-white border-t pt-2',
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
          {
            id: 'help-center',
            icon: (
              <QuestionMarkCircleIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />
            ),
            label: 'Help center',
            href: 'https://help.superads.ai',
            target: '_blank',
            buttonProps: {
              className: 'font-normal'
            }
          },
          {
            id: 'whats-new',
            icon: <GiftIcon className='h-4 w-4 text-gray-400 group-hover:text-gray-500' />,
            label: "What's new",
            onClick: openResourceCenter,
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
        ].filter(Boolean) as IMenuItem[]
      }
    ],
    [groups, navigate, openResourceCenter, themeSwitchMenu, organizationWorkspacesGroup]
  );

  const handleAction: (key: Key | Key[]) => void = useCallback(
    (key) => {
      if (key === 'create-workspace') {
        setCreateWorkspaceModalOpen(true);
      } else if (key === 'sign-out') {
        navigate.push('/logout');
      } else if (key === 'whats-new') {
        openResourceCenter();
      } else if (key === 'help-center') {
        return;
      } else {
        setValue(key);
      }
    },
    [setValue, navigate, openResourceCenter]
  );

  return (
    <OrganizationActionsProvider>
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
            <OrganizationSnippet />

            {(data?.length || 0) > 5 || isLoadingData ? (
              <DropdownMenuSearchField
                autoFocus={open}
                value={filter}
                placeholder={'Search workspace...'}
                aria-label={'Search workspace'}
                onChange={onFilterChange}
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
                ) : isLoadingData ? (
                  <div className={'flex items-center justify-start gap-2.5 w-full py-3 px-4'}>
                    <Spinner size={'md'} className={'grow-0 w-auto'} />{' '}
                    <span className={'flex flex-1 text-xs'}>Loading...</span>
                  </div>
                ) : (
                  'No workspaces found'
                )
              }
              truncate={10}
              sortFn={sort}
              onAction={handleAction}
              dependencies={[finalGroups, selectedKeys, disabledKeys, hiddenKeys, filter, setValue]}
            />
          </Dropdown>
        </div>
      </Skeleton>
    </OrganizationActionsProvider>
  );
}
