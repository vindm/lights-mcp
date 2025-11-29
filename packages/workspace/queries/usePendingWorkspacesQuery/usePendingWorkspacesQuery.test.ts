import { waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { setupServer } from 'msw/node';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { asJsonResponse } from '#/src/utils/test-utils/asJsonResponse';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { usePendingWorkspacesQuery } from './usePendingWorkspacesQuery';
import { WorkspaceInviteOrganization } from './usePendingWorkspacesQuery.type';
import { WorkspaceInvite } from '../../types/WorkspaceInvite';

const mockWorkspaceInvite: WorkspaceInvite = {
  id: 'invite-1',
  deletedAt: null,
  email: 'user@example.com',
  existingUser: true,
  fromName: 'John Doe',
  workspace: {
    website: 'https://example.com',
    id: 'workspace-1',
    name: 'Test Workspace',
    logo: null,
    members: [
      {
        userId: 'user-1',
        role: 'COLLABORATOR',
        accepted: false,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com'
      }
    ],
    airbyteWorkspaceId: 'airbyte-workspace-1',
    adsAccount: [],
    timezone: 'Asia/Kuala_Lumpur',
    subscriptionType: SubscriptionType.COMMUNITY,
    createdAt: 1722414584,
    updatedAt: 1722414584,
    deletedAt: null
  },
  role: 'COLLABORATOR' as const,
  acceptedAt: null,
  acceptedUser: null,
  organizationId: 'org-1',
  createdAt: new Date(1722414584),
  updatedAt: new Date(1722414584)
};

const mockOrganization: WorkspaceInviteOrganization = {
  id: 'org-1',
  name: 'Acme Corp',
  logo: 'https://example.com/logo.png',
  sampleMemebers: [
    {
      email: 'member1@acme.com',
      firstName: 'Alice',
      lastName: 'Johnson',
      profilePictureUrl: 'https://example.com/alice.jpg'
    },
    {
      email: 'member2@acme.com',
      firstName: 'Bob',
      lastName: 'Williams',
      profilePictureUrl: undefined
    }
  ]
};

const server = setupServer();

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('usePendingWorkspacesQuery - Response Transformation', () => {
  it('should pass through legacy response format without transformation', async () => {
    server.use(
      http.get('/api/invite/pending', () => {
        return HttpResponse.json([mockWorkspaceInvite]);
      })
    );

    const { result } = renderHook(() => usePendingWorkspacesQuery());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(1);
    expect(result.current.data?.[0]).toEqual(asJsonResponse(mockWorkspaceInvite));
  });

  it('should transform new response format and enrich with organization data', async () => {
    server.use(
      http.get('/api/invite/pending', () => {
        return HttpResponse.json({
          invites: [mockWorkspaceInvite],
          organizations: [mockOrganization]
        });
      })
    );

    const { result } = renderHook(() => usePendingWorkspacesQuery());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(1);
    expect(result.current.data?.[0]).toEqual(
      asJsonResponse({
        ...mockWorkspaceInvite,
        workspace: {
          ...mockWorkspaceInvite.workspace,
          invite: {
            id: mockWorkspaceInvite.id,
            fromName: mockWorkspaceInvite.fromName
          },
          memberCount: mockWorkspaceInvite.workspace.members.length,
          sampleMembers: [mockWorkspaceInvite.workspace.members[0]]
        },
        organization: mockOrganization
      })
    );
  });

  it('should correctly match multiple invites with their organizations', async () => {
    const invite2 = {
      ...mockWorkspaceInvite,
      id: 'invite-2',
      organizationId: 'org-2',
      fromName: 'Jane Doe'
    };

    const organization2 = {
      ...mockOrganization,
      id: invite2.organizationId,
      name: 'Beta Inc'
    };

    server.use(
      http.get('/api/invite/pending', () => {
        return HttpResponse.json({
          invites: [mockWorkspaceInvite, invite2],
          organizations: [mockOrganization, organization2]
        });
      })
    );

    const { result } = renderHook(() => usePendingWorkspacesQuery());

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(2);
    expect(result.current.data?.[0]).toEqual(
      asJsonResponse({
        ...mockWorkspaceInvite,
        workspace: {
          ...mockWorkspaceInvite.workspace,
          invite: {
            id: mockWorkspaceInvite.id,
            fromName: mockWorkspaceInvite.fromName
          },
          memberCount: mockWorkspaceInvite.workspace.members.length,
          sampleMembers: [mockWorkspaceInvite.workspace.members[0]]
        },
        organization: mockOrganization
      })
    );
    expect(result.current.data?.[1]).toEqual(
      asJsonResponse({
        ...invite2,
        workspace: {
          ...invite2.workspace,
          invite: {
            id: invite2.id,
            fromName: invite2.fromName
          },
          memberCount: invite2.workspace.members.length,
          sampleMembers: [invite2.workspace.members[0]]
        },
        organization: organization2
      })
    );
  });
});
