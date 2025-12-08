import type { Meta, StoryObj } from '@storybook/nextjs';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { Role } from '#/packages/permissions';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { InviteWorkspaceSelector } from '../invite-workspace-selector';
import { InviteMemberRow } from './InviteMemberRow';

const ORGANIZATION_ID = 'organization-1';

const mockWorkspaces: OrganizationWorkspace[] = [
  {
    id: 'workspace-1',
    name: 'Workspace 1',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-1',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  },
  {
    id: 'workspace-2',
    name: 'Workspace 2',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-2',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  }
];

const createWorkspacesHandler = (workspaces: OrganizationWorkspace[]) =>
  http.get('*/organizations/:organizationId/workspaces', () => HttpResponse.json(workspaces));

const createUserHandlerWithRole = (role: IUserInfo['user']['role']) =>
  http.get('*/user/me', () =>
    HttpResponse.json<IUserInfo>({
      user: {
        id: 'current-user-id',
        email: 'current.user@example.com',
        firstName: 'Current',
        lastName: 'User',
        role,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastLogin: Date.now()
      }
    })
  );

const meta = {
  title: 'Settings/InviteMemberRow',
  component: InviteMemberRow,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId='workspace-1' organizationId={ORGANIZATION_ID}>
        <div className='w-[800px] p-4'>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN'), createWorkspacesHandler(mockWorkspaces)]
    }
  },
  args: {
    email: 'user@example.com',
    role: 'USER' as Role,
    workspaceIds: [],
    isExistingMember: false,
    onRoleChange: () => {
      // Mock handler
    },
    onWorkspaceIdsChange: () => {
      // Mock handler
    },
    onRemove: () => {
      // Mock handler
    },
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    )
  }
} satisfies Meta<typeof InviteMemberRow>;

export default meta;

type Story = StoryObj<typeof meta>;

// this story is here for visual regression testing
export const LongEmailTruncates: Story = {
  args: {
    email:
      'very.long.email.address.that.should.be.truncated.because.it.exceeds.the.maximum.width@example.com'
  }
};
