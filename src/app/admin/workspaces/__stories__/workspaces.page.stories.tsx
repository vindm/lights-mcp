import type { Meta, StoryObj } from '@storybook/nextjs';
import { HttpResponse, http } from 'msw';
import AdminWorkspaces from '../page';

const mockWorkspaces = {
  paginationMeta: {
    pageSize: 20,
    maxPage: 1,
    count: 3
  },
  workspaces: [
    {
      id: 'workspace-1',
      name: 'Test Workspace 1',
      logo: null
    },
    {
      id: 'workspace-2',
      name: 'Test Workspace 2',
      logo: null
    },
    {
      id: 'workspace-3',
      name: 'Test Workspace 3',
      logo: 'https://example.com/logo.png'
    }
  ]
};

const meta = {
  title: 'Pages/Admin/Workspaces',
  component: AdminWorkspaces,
  decorators: [],
  parameters: {
    layout: 'fullscreen',
    msw: {
      handlers: [
        http.get('/api/auth/session', () => {
          return HttpResponse.json({
            userSub: 'test-user-123'
          });
        })
      ]
    }
  }
} satisfies Meta<typeof AdminWorkspaces>;

export default meta;
type Story = StoryObj<typeof AdminWorkspaces>;

export const Default: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace/all?include_members=true', () => {
          return HttpResponse.json(mockWorkspaces);
        })
      ]
    }
  }
};

export const Loading: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace/all?include_members=true', async () => {
          await new Promise((resolve) => setTimeout(resolve, 2000));
          return HttpResponse.json(mockWorkspaces);
        })
      ]
    }
  }
};

export const Empty: Story = {
  parameters: {
    msw: {
      handlers: [
        http.get('/api/workspace/all?include_members=true', () => {
          return HttpResponse.json([]);
        })
      ]
    }
  }
};
