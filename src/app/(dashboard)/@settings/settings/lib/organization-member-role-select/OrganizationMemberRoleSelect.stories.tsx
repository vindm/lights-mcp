import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, fn, screen, userEvent, within } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import type { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { OrganizationMemberRoleSelect } from './OrganizationMemberRoleSelect';

const ORGANIZATION_ID = 'organization-123';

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
  title: 'Settings/OrganizationMemberRoleSelect',
  component: OrganizationMemberRoleSelect,
  parameters: {
    layout: 'centered'
  },
  decorators: [
    (Story) => (
      <WorkspaceProvider organizationId={ORGANIZATION_ID}>
        <Story />
      </WorkspaceProvider>
    )
  ]
} satisfies Meta<typeof OrganizationMemberRoleSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CurrentUserIsAdmin: Story = {
  args: {
    role: 'USER',
    onChange: fn(),
    disabled: false
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('Admin')).toBeInTheDocument();
    expect(dropdownMenu.getByText('User')).toBeInTheDocument();
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
  }
};

export const CurrentUserIsUser: Story = {
  args: {
    role: 'USER',
    onChange: fn(),
    disabled: false
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('USER')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('User')).toBeInTheDocument();
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
    expect(dropdownMenu.queryByText('Admin')).not.toBeInTheDocument();
  }
};

export const CurrentUserIsGuest: Story = {
  args: {
    role: 'GUEST',
    onChange: fn(),
    disabled: false
  },
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('GUEST')]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roleButton = await canvas.findByRole('button', { name: 'Select role' });
    await userEvent.click(roleButton);
    const dropdownMenu = within(screen.getByRole('menu'));
    expect(dropdownMenu.getByText('Guest')).toBeInTheDocument();
    expect(dropdownMenu.queryByText('Admin')).not.toBeInTheDocument();
    expect(dropdownMenu.queryByText('User')).not.toBeInTheDocument();
  }
};
