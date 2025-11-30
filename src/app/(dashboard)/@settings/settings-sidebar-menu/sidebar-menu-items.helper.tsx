'use client';

import { SignalIcon } from '@heroicons/react/20/solid';
import {
  CubeIcon,
  Squares2X2Icon,
  UserCircleIcon,
  UserGroupIcon,
  UsersIcon
} from '@heroicons/react/24/outline';
import React from 'react';
import { SubscriptionMenuItems } from '#/packages/subscription/components/SubscriptionMenuItems';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import MenuItem, { MenuItemCounterBadge } from '#/src/components/Page/MenuItem';

type MenuItemConfig = {
  id: string;
  render: () => React.ReactNode;
};

type MenuCategory = {
  title: string;
  items: MenuItemConfig[];
};

type MenuItems = MenuCategory[];

// centralized menu item definitions
// new items may be added here and referenced where collections of menu items need to be constructed based on user's role
const MENU_ITEMS = {
  workspaceMembers: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'workspace-members',
    render: () => (
      <MenuItem
        icon={UsersIcon}
        name='Members'
        replace
        href={`/settings/workspace-members?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  dataSources: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'datasources',
    render: () => (
      <MenuItem
        icon={SignalIcon}
        name='Data sources'
        replace
        href={`/settings/datasources?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  customBreakdowns: (from: string): MenuItemConfig => ({
    id: 'custom-dimensions',
    render: () => (
      <MenuItem
        icon={CubeIcon}
        name='Custom breakdowns'
        replace
        href={`/settings/custom-dimensions?from=${from}`}
      />
    )
  }),
  organizationMembers: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'organization-members',
    render: () => (
      <MenuItem
        icon={UserGroupIcon}
        name='All members'
        replace
        href={`/settings/organization-members?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  workspaces: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'workspaces',
    render: () => (
      <MenuItem
        icon={Squares2X2Icon}
        name='Workspaces'
        replace
        href={`/settings/workspaces?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  workspacesNew: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'workspaces-new',
    render: () => (
      <MenuItem
        icon={Squares2X2Icon}
        name='Workspaces (new)'
        replace
        href={`/settings/workspaces-new?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  myWorkspaces: (from: string, badgeCount?: number): MenuItemConfig => ({
    id: 'my-workspaces',
    render: () => (
      <MenuItem
        icon={UserGroupIcon}
        name='My workspaces'
        replace
        href={`/settings/workspaces?from=${from}`}
        badge={badgeCount ? <MenuItemCounterBadge count={badgeCount} /> : undefined}
      />
    )
  }),
  profile: (from: string): MenuItemConfig => ({
    id: 'profile',
    render: () => (
      <MenuItem
        icon={UserCircleIcon}
        name='Profile'
        replace
        href={`/settings/profile?from=${from}`}
      />
    )
  }),
  myProfile: (from: string): MenuItemConfig => ({
    id: 'my-profile',
    render: () => (
      <MenuItem
        icon={UserCircleIcon}
        name='My profile'
        replace
        href={`/settings/profile?from=${from}`}
      />
    )
  }),
  subscription: (): MenuItemConfig => ({
    id: 'subscription',
    render: () => <SubscriptionMenuItems />
  })
};

export const getMenuItems = (
  role: IUserInfo['user']['role'],
  hasOrganization: boolean,
  isOrganizationSuperside: boolean,
  fromUrl: string,
  badgeCounts: {
    pendingWorkspaceMembers?: number;
    pendingOrganizationMembers?: number;
    expiredDataSources?: number;
    pendingWorkspaces?: number;
  }
): MenuItems => {
  if (!hasOrganization) {
    // no organization: user is effectively admin for menu purposes
    return [
      {
        title: 'Workspace',
        items: [
          MENU_ITEMS.workspaceMembers(fromUrl, badgeCounts.pendingWorkspaceMembers),
          MENU_ITEMS.dataSources(fromUrl, badgeCounts.expiredDataSources),
          MENU_ITEMS.customBreakdowns(fromUrl),
          MENU_ITEMS.subscription()
        ]
      },
      {
        title: 'Account',
        items: [
          MENU_ITEMS.profile(fromUrl),
          MENU_ITEMS.workspaces(fromUrl, badgeCounts.pendingWorkspaces)
        ]
      }
    ];
  }

  switch (role) {
    case 'ADMIN':
      return [
        {
          title: 'Workspace',
          items: [
            MENU_ITEMS.workspaceMembers(fromUrl, badgeCounts.pendingWorkspaceMembers),
            MENU_ITEMS.dataSources(fromUrl, badgeCounts.expiredDataSources),
            MENU_ITEMS.customBreakdowns(fromUrl)
          ]
        },
        {
          title: 'Organization',
          items: [
            MENU_ITEMS.organizationMembers(fromUrl, badgeCounts.pendingOrganizationMembers),
            MENU_ITEMS.workspaces(fromUrl, badgeCounts.pendingWorkspaces),
            // ODO - SUP-607
            // workspacesNew settings section is a temporary solution to display non-org workspaces for members of the Superside workspace
            // MENU_ITEMS.workspacesNew MUST replace MENU_ITEMS.workspaces BEFORE organization layer (incl. migration) is launched
            ...(isOrganizationSuperside
              ? [MENU_ITEMS.workspacesNew(fromUrl, badgeCounts.pendingWorkspaces)]
              : []),
            MENU_ITEMS.subscription()
          ]
        },
        {
          title: 'Account',
          items: [MENU_ITEMS.myProfile(fromUrl)]
        }
      ];

    case 'USER':
    case 'GUEST':
      return [
        {
          title: 'Workspace',
          items: [
            MENU_ITEMS.workspaceMembers(fromUrl, badgeCounts.pendingWorkspaceMembers),
            MENU_ITEMS.dataSources(fromUrl, badgeCounts.expiredDataSources),
            MENU_ITEMS.customBreakdowns(fromUrl)
          ]
        },
        {
          title: 'Account',
          items: [
            MENU_ITEMS.myWorkspaces(fromUrl, badgeCounts.pendingWorkspaces),
            MENU_ITEMS.myProfile(fromUrl)
          ]
        }
      ];

    default:
      console.error(`[SettingsSidebarMenu] Unexpected role encountered: "${role}"`, {
        role,
        hasOrganization
      });
      // return minimal safe menu to avoid UI crash
      return [
        {
          title: 'Account',
          items: [MENU_ITEMS.profile(fromUrl)]
        }
      ];
  }
};
