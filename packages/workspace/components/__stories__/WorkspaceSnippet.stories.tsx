import type { Meta, StoryObj } from '@storybook/nextjs';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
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

const mockWorkspace: OrganizationWorkspace = {
  id: '1',
  name: 'Sample Workspace',
  createdAt: 1722414584,
  updatedAt: 1722414584,
  deletedAt: null,
  logo: 'https://i.pravatar.cc/150?u=1',
  website: 'https://example.com',
  airbyteWorkspaceId: '1',
  timezone: 'Asia/Kuala_Lumpur',
  subscriptionType: SubscriptionType.COMMUNITY,
  sampleMembers: [
    {
      userId: '1',
      email: 'john@example.com',
      role: 'ADMIN',
      firstName: 'John',
      lastName: 'Doe',
      profilePictureUrl: 'https://i.pravatar.cc/150?u=1',
      accepted: true,
      memberId: '1'
    },
    {
      userId: '2',
      email: 'jane@example.com',
      role: 'USER',
      firstName: 'Jane',
      lastName: 'Smith',
      profilePictureUrl: 'https://i.pravatar.cc/150?u=2',
      accepted: true,
      memberId: '2'
    }
  ],
  adsAccount: [
    {
      id: '1',
      adsAccountName: 'Ads Account 1',
      createdAt: 1722414584,
      updatedAt: 1722414584,
      deletedAt: null,
      type: Platform.GOOGLE_ADS,
      adsAccountId: '1',
      workspaceId: '1',
      userId: '1',
      accessToken: '1234567890',
      expiredSession: false,
      lastSync: 1722414584,
      currency: 'USD'
    },
    {
      id: '2',
      adsAccountName: 'Ads Account 2',
      createdAt: 1722414584,
      updatedAt: 1722414584,
      deletedAt: null,
      type: Platform.GOOGLE_ADS,
      adsAccountId: '2',
      workspaceId: '1',
      userId: '2',
      accessToken: '1234567890',
      expiredSession: false,
      lastSync: 1722414584,
      currency: 'USD'
    }
  ]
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
    workspace: {
      ...mockWorkspace,
      invite: {
        id: '1',
        fromName: 'John Doe'
      }
    }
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
