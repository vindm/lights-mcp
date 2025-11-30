'use client';

import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useReadOrganizationMembers } from '#/packages/api/organization';
import { usePendingWorkspacesQuery } from '#/packages/workspace/queries/usePendingWorkspacesQuery';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import { useUser } from '#/src/libs/session/user/useUser';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { getMenuItems } from './sidebar-menu-items.helper';

type MenuItemConfig = {
  id: string;
  render: () => React.ReactNode;
};

type MenuCategory = {
  title: string;
  items: MenuItemConfig[];
};

type MenuStructure = MenuCategory[];

export const SettingsSidebarMenu = () => {
  const [menuItems, setMenuItems] = useState<MenuStructure>([]);

  const searchParams = useSearchParams();
  const [workspace] = useWorkspace();
  const [auth] = useUser();
  const pendingWorkspacesQuery = usePendingWorkspacesQuery();
  const workspaceMembersQuery = useMembersQuery();
  const organizationMembersQuery = useReadOrganizationMembers();
  const connectedAccounts = workspace?.adsAccount;

  const hasOrganization = Boolean(workspace?.organizationId);
  const isOrganizationSuperside =
    workspace?.organizationId === '99f61528-4495-483a-b93f-a79b8896961b';
  const userRole = auth?.user?.role || 'ADMIN';

  useEffect(() => {
    const pendingWorkspaceMembers = workspaceMembersQuery.data?.filter(
      (member) => !member.accepted
    );
    const pendingOrganizationMembers = organizationMembersQuery.data?.filter(
      (member) => !member.accepted
    );
    const pendingWorkspaces = pendingWorkspacesQuery.data;
    const expiredDataSources = connectedAccounts?.filter((acc) => acc.expiredSession);
    const fromUrl = searchParams.get('from') || '/';

    setMenuItems(
      getMenuItems(userRole, hasOrganization, isOrganizationSuperside, fromUrl, {
        pendingWorkspaceMembers: pendingWorkspaceMembers?.length,
        pendingOrganizationMembers: pendingOrganizationMembers?.length,
        expiredDataSources: expiredDataSources?.length,
        pendingWorkspaces: pendingWorkspaces?.length
      })
    );
  }, [
    connectedAccounts,
    hasOrganization,
    workspaceMembersQuery.data,
    pendingWorkspacesQuery.data,
    searchParams,
    userRole,
    organizationMembersQuery.data,
    isOrganizationSuperside
  ]);

  return (
    <nav className='flex flex-1 flex-col overflow-hidden'>
      <ul className='space-y-1 flex grow flex-col gap-2 mx-2.5'>
        {menuItems.map((category, categoryIndex) => (
          <React.Fragment key={category.title}>
            <h6
              className={`text-xs font-medium leading-6 text-gray-500 mx-2 ${categoryIndex > 0 ? 'mt-2' : ''}`}
            >
              {category.title}
            </h6>
            <ul role='list' className='space-y-1 flex flex-col gap-2'>
              {category.items.map((item) => (
                <React.Fragment key={item.id}>{item.render()}</React.Fragment>
              ))}
            </ul>
          </React.Fragment>
        ))}
      </ul>
    </nav>
  );
};
