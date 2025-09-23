import type { Meta, StoryObj } from '@storybook/nextjs';
import { OldAdAccountEmptyList } from '../AdAccountEmptyList';

const meta: Meta<typeof OldAdAccountEmptyList> = {
  title: 'Components/AdAccountList/AdAccountEmptyList',
  component: OldAdAccountEmptyList,
  parameters: {
    layout: 'centered'
  }
};

export default meta;
type Story = StoryObj<typeof OldAdAccountEmptyList>;

export const Default: Story = {
  parameters: {
    reactRouter: {
      routing: {
        path: '/',
        location: '/'
      }
    }
  }
};
