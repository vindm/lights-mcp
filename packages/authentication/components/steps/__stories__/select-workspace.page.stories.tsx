/* eslint-disable @typescript-eslint/no-empty-function */
import { Meta, StoryObj } from '@storybook/nextjs';
import { HttpResponse, http } from 'msw';
import { SelectWorkspaceScreen } from '../../steps/SelectWorkspaceScreen';

const meta: Meta<typeof SelectWorkspaceScreen> = {
  title: 'Pages/Workspaces',
  component: SelectWorkspaceScreen,
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace?include_members=true', () => {
          return HttpResponse.json([
            {
              id: '1',
              name: 'Workspace 1',
              logo: null,
              members: [
                { id: '1', name: 'User 1', picture: null },
                { id: '2', name: 'User 2', picture: null }
              ]
            },
            {
              id: '2',
              name: 'Workspace 2',
              logo: null,
              members: [
                { id: '3', name: 'User 3', picture: null },
                { id: '4', name: 'User 4', picture: null }
              ]
            }
          ]);
        }),
        http.get('/api/invite/pending?include_members=true', () => {
          return HttpResponse.json([
            {
              id: '123',
              workspace: {
                id: '3',
                name: 'Pending Workspace',
                logo: null,
                members: [{ id: '5', name: 'User 5', picture: null }]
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
