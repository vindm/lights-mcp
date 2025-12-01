/* eslint-disable @typescript-eslint/no-empty-function */
import { Meta, StoryObj } from '@storybook/nextjs';
import { HttpResponse, http } from 'msw';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { SelectWorkspaceScreen } from '../../steps/SelectWorkspaceScreen';

const mockWorkspaces: OrganizationWorkspace[] = [
  {
    id: 'workspace-1',
    name: 'Workspace 1',
    logo: null,
    website: 'https://example.com',
    airbyteWorkspaceId: '1',
    timezone: 'Asia/Kuala_Lumpur',
    subscriptionType: SubscriptionType.COMMUNITY,
    createdAt: 1722414584,
    updatedAt: 1722414584,
    deletedAt: null,
    adsAccount: [],
    sampleMembers: [
      {
        userId: '1',
        email: 'user1@example.com',
        role: 'ADMIN',
        firstName: 'User',
        lastName: '1',
        profilePictureUrl: 'https://example.com/user1.jpg',
        accepted: true,
        memberId: '1'
      },
      {
        userId: '2',
        email: 'user2@example.com',
        role: 'USER',
        firstName: 'User',
        lastName: '2',
        profilePictureUrl: 'https://example.com/user2.jpg',
        accepted: true,
        memberId: '2'
      }
    ]
  }
];

const meta: Meta<typeof SelectWorkspaceScreen> = {
  title: 'Pages/Workspaces',
  component: SelectWorkspaceScreen,
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace?include_members=true', () => {
          return HttpResponse.json(mockWorkspaces);
        }),
        http.get('/api/invite/pending?include_members=true', () => {
          return HttpResponse.json([
            {
              id: '123',
              workspace: {
                id: '3',
                name: 'Pending Workspace',
                logo: null,
                sampleMembers: [
                  {
                    userId: '5',
                    memberId: '5',
                    email: 'user5@example.com',
                    role: 'USER',
                    firstName: 'User',
                    lastName: '5'
                  }
                ]
              },
              fromName: 'John Doe'
            }
          ]);
        }),
        http.post('/api/workspace-members/accept/:inviteId', () => {
          return HttpResponse.json({ success: true });
        }),
        http.get('/api/organizations', () => {
          return HttpResponse.json([
            {
              id: 'org-1',
              name: 'Organization 1',
              organizationType: 'ORGANIZATION',
              subscriptionType: 'PROFESSIONAL',
              createdAt: Date.now(),
              updatedAt: Date.now()
            }
          ]);
        })
      ]
    }
  }
};

export default meta;
type Story = StoryObj<typeof SelectWorkspaceScreen>;

export const Default: Story = {
  args: {
    from: '/dashboard'
  }
};

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace?include_members=true', () => {
          return HttpResponse.json([]);
        }),
        http.get('/api/invite/pending?include_members=true', () => {
          return HttpResponse.json([]);
        }),
        http.get('/api/organizations', () => {
          return HttpResponse.json([]);
        })
      ]
    }
  }
};

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace?include_members=true', async () => {
          await new Promise(() => {});
          return HttpResponse.json([]);
        }),
        http.get('/api/invite/pending?include_members=true', async () => {
          await new Promise(() => {});
          return HttpResponse.json([]);
        }),
        http.get('/api/organizations', async () => {
          await new Promise(() => {});
          return HttpResponse.json([]);
        })
      ]
    }
  }
};

export const PendingWorkspacesWithOrganizations: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace?include_members=true', () => {
          return HttpResponse.json([]);
        }),
        http.get('/api/invite/pending?include_members=true', () => {
          return HttpResponse.json([
            {
              id: '123',
              workspace: {
                id: '3',
                name: 'Marketing Workspace',
                logo: null,
                sampleMembers: []
              },
              organization: {
                id: 'org-1',
                name: 'Organization 1',
                sampleMembers: [
                  {
                    userId: '5',
                    memberId: '5',
                    email: 'john@example.com',
                    role: 'ADMIN',
                    firstName: 'John',
                    lastName: 'Doe',
                    profilePictureUrl: 'https://example.com/john.jpg',
                    accepted: true
                  },
                  {
                    userId: '6',
                    memberId: '6',
                    email: 'sarah@example.com',
                    role: 'USER',
                    firstName: 'Sarah',
                    lastName: 'Smith',
                    profilePictureUrl: 'https://example.com/sarah.jpg',
                    accepted: true
                  },
                  {
                    userId: '7',
                    memberId: '7',
                    email: 'mike@example.com',
                    role: 'USER',
                    firstName: 'Mike',
                    lastName: 'Johnson',
                    accepted: true
                  }
                ]
              },
              fromName: 'John Doe'
            }
          ]);
        }),
        http.get('/api/organizations', () => {
          return HttpResponse.json([
            {
              id: 'org-1',
              name: 'Organization 1',
              organizationType: 'ORGANIZATION',
              subscriptionType: 'PROFESSIONAL',
              createdAt: Date.now(),
              updatedAt: Date.now()
            }
          ]);
        })
      ]
    }
  }
};
