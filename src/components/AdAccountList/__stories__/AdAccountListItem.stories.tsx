import type { Meta, StoryObj } from '@storybook/nextjs';
import { AdAccountListItem } from '../AdAccountListItem';

const meta: Meta<typeof AdAccountListItem> = {
  title: 'Components/AdAccountList/AdAccountListItem',
  component: AdAccountListItem,
  parameters: {
    layout: 'padded'
  }
};

export default meta;
type Story = StoryObj<typeof AdAccountListItem>;

const mockImportResult = {
  completed: true,
  lastSyncAt: new Date().toISOString(),
  currentSyncDate: '2023-05-02',
  initialStartDate: '2023-05-02',
  initialEndDate: '2024-05-02'
};

// Mock data
const mockAdAccount = {
  id: '1',
  adsAccountName: 'Test Ad Account',
  adsAccountId: '356222349028771',
  type: 'facebook',
  expiredSession: false,
  importResult: mockImportResult
};

export const Default: Story = {
  args: {
    adAccount: mockAdAccount,
    importResult: mockImportResult
  }
};

export const Loading: Story = {
  args: {
    adAccount: undefined
  }
};

export const ExpiredSession: Story = {
  args: {
    adAccount: {
      ...mockAdAccount,
      expiredSession: true
    },
    importResult: mockImportResult
  }
};

export const Syncing: Story = {
  args: {
    adAccount: {
      ...mockAdAccount
    },
    importResult: {
      ...mockImportResult,
      completed: false
    },
    triggerJob: {
      isPending: true
    }
  }
};
