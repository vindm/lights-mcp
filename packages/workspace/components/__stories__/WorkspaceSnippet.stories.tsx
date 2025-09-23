import type { Meta, StoryObj } from '@storybook/nextjs';
import { WorkspaceSnippet } from '../WorkspaceSnippet';

const meta: Meta<typeof WorkspaceSnippet> = {
  title: 'Components/Workspace/WorkspaceSnippet',
  component: WorkspaceSnippet,
  parameters: {
    layout: 'padded'
  },
  decorators: [
    (Story) => (
      <div className='max-w-4xl'>
        <Story />
      </div>
    )
  ]
};

export default meta;
type Story = StoryObj<typeof WorkspaceSnippet>;

const mockWorkspace = {
  id: '1',
  name: 'Sample Workspace',
  members: [
    {
      id: '1',
      userId: '1',
      role: 'OWNER',
      user: {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://i.pravatar.cc/150?u=1'
      }
    },
    {
      id: '2',
      userId: '2',
      role: 'MEMBER',
      user: {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        avatar: 'https://i.pravatar.cc/150?u=2'
      }
    }
  ],
  adsAccount: [
    { id: '1', name: 'Ads Account 1' },
    { id: '2', name: 'Ads Account 2' }
  ],
  adsAccounts: [
    { id: '1', name: 'Ads Account 1' },
    { id: '2', name: 'Ads Account 2' }
  ]
};

const mockInvite = {
  id: '1',
  email: 'invited@example.com',
  role: 'MEMBER',
  workspace: mockWorkspace,
  workspaceId: '1',
  status: 'PENDING'
};

export const Default: Story = {
  args: {
    workspace: mockWorkspace
  }
};

export const Loading: Story = {
  args: {
    isLoading: true
  }
};

export const WithInvite: Story = {
  args: {
    workspace: mockWorkspace,
    workspaceInvite: mockInvite
  }
};

export const Active: Story = {
  args: {
    workspace: mockWorkspace
  },
  parameters: {
    mockData: [
      {
        url: '/api/session',
        method: 'GET',
        status: 200,
        response: {
          workspaceId: '1'
        }
      }
    ]
  }
};
