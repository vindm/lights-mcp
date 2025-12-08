import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { fn, within } from 'storybook/test';
import { OrganizationMember, OrganizationWorkspace } from '#/packages/api/organization';
import { Role } from '#/packages/permissions/permissions';
import { SubscriptionType } from '#/packages/subscription/types/Checkout';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { InviteWorkspaceSelector } from '../invite-workspace-selector';
import {
  InviteFormBase,
  OrganizationInviteFormBaseProps,
  WorkspaceInviteFormBaseProps
} from './InviteFormBase';
import type { InvitesFormData } from './InviteFormBase.schema';

type Invite = InvitesFormData['invites'][number];

const ORGANIZATION_ID = 'organization-1';
const WORKSPACE_ID = 'workspace-1';

const mockOrganizationMembers: OrganizationMember[] = [
  {
    accepted: true,
    email: 'john.doe@example.com',
    role: 'USER',
    userId: 'user-1',
    memberId: 'member-1',
    firstName: 'John',
    lastName: 'Doe',
    profilePictureUrl: '',
    workspaces: []
  },
  {
    accepted: true,
    email: 'jane.smith@example.com',
    role: 'ADMIN',
    userId: 'user-2',
    memberId: 'member-2',
    firstName: 'Jane',
    lastName: 'Smith',
    profilePictureUrl: '',
    workspaces: []
  },
  {
    accepted: true,
    email: 'alice.johnson@example.com',
    role: 'USER',
    userId: 'user-3',
    memberId: 'member-3',
    firstName: 'Alice',
    lastName: 'Johnson',
    profilePictureUrl: '',
    workspaces: []
  },
  {
    accepted: true,
    email: 'bob.wilson@example.com',
    role: 'USER',
    userId: 'user-4',
    memberId: 'member-4',
    firstName: 'Bob',
    lastName: 'Wilson',
    profilePictureUrl: '',
    workspaces: []
  }
];

const mockWorkspaceMembers: WorkspaceMember[] = [
  {
    accepted: true,
    email: 'existing.workspace.member@example.com',
    role: 'USER',
    userId: 'user-5',
    memberId: 'member-5',
    firstName: 'Existing',
    lastName: 'Member',
    profilePictureUrl: ''
  }
];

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
  },
  {
    id: 'workspace-3',
    name: 'Workspace 3',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
    logo: null,
    website: null,
    airbyteWorkspaceId: 'airbyte-3',
    adsAccount: [],
    timezone: 'UTC',
    subscriptionType: SubscriptionType.PROFESSIONAL,
    organizationId: ORGANIZATION_ID
  }
];

const createUserHandlerWithRole = (role: Role) =>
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

const createOrganizationMembersHandler = (members: OrganizationMember[]) =>
  http.get('*/organizations/:organizationId/members', () => HttpResponse.json(members));

const createWorkspaceMembersHandler = (members: WorkspaceMember[]) =>
  http.get('*/workspace/:workspaceId/member', () => HttpResponse.json(members));

const createWorkspacesHandler = (workspaces: OrganizationWorkspace[]) =>
  http.get('*/organizations/:organizationId/workspaces', () => HttpResponse.json(workspaces));

const onSubmitMock = fn(async () => {
  // Mock implementation
});
const onCloseMock = fn();

const meta = {
  title: 'Settings/InviteFormBase',
  component: InviteFormBase,
  decorators: [
    (Story) => (
      <WorkspaceProvider workspaceId={WORKSPACE_ID} organizationId={ORGANIZATION_ID}>
        <div className='w-[600px] p-4'>
          <Story />
        </div>
      </WorkspaceProvider>
    )
  ],
  parameters: {
    layout: 'centered',
    msw: {
      handlers: [
        createUserHandlerWithRole('ADMIN'),
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspaceMembersHandler(mockWorkspaceMembers)
      ]
    }
  },
  args: {
    mode: 'workspace' as const,
    workspaceId: WORKSPACE_ID,
    organizationMembers: mockOrganizationMembers,
    workspaceMembers: mockWorkspaceMembers,
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  }
} satisfies Meta<WorkspaceInviteFormBaseProps>;

export default meta;

type WorkspaceInviteFormStory = StoryObj<typeof meta>;

type OrganizationInviteFormStory = StoryObj<Meta<OrganizationInviteFormBaseProps>>;

// ============================================================================
// Emails Input Tests
// ============================================================================

export const FiltersAutocompleteCaseInsensitive: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'JOHN');
    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
      expect(within(menu).getByText('john.doe@example.com')).toBeInTheDocument();
      expect(within(menu).getByText('alice.johnson@example.com')).toBeInTheDocument();
      expect(within(menu).getAllByRole('menuitem')).toHaveLength(2);
    });
  }
};

export const ExcludesExistingEmailsFromAutocomplete: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // First add an email
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
    });

    await userEvent.clear(input);
    await userEvent.type(input, 'john');
    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
      expect(within(menu).queryByText('john.doe@example.com')).not.toBeInTheDocument();
    });
  }
};

export const ExcludesWorkspaceMembersFromAutocomplete: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'existing');
    await waitFor(() => {
      expect(canvas.queryByText('existing.workspace.member@example.com')).not.toBeInTheDocument();
    });
  }
};

export const ClosesMenuWhenOptionsUnavailable: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    await userEvent.clear(input);
    await userEvent.type(input, 'xy');
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

export const ClearsErrorWhenInputBecomesEmpty: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');

    await userEvent.type(input, 'invalid-email');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const errorMessage = canvas.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent(/invalid email/i);
    });

    await userEvent.clear(input);

    await waitFor(() => {
      expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    });
  }
};

export const ShowsInvalidEmailsInInputAfterPaste: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('valid1@example.com,invalid-email,valid2@example.com');
    await waitFor(() => {
      ['valid1@example.com', 'valid2@example.com'].forEach((email) => {
        expect(canvas.getByRole('group', { name: `Email: ${email}` })).toBeInTheDocument();
      });
      expect(input).toHaveValue('invalid-email');
    });
  }
};

export const PreventsAddingExistingWorkspaceMember: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'existing.workspace.member@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const errorMessage = canvas.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent(
        /existing\.workspace\.member@example\.com is already a member of this workspace/i
      );
      expect(
        canvas.queryByRole('group', { name: 'Email: existing.workspace.member@example.com' })
      ).not.toBeInTheDocument();
      expect(input).toHaveValue('existing.workspace.member@example.com');
    });
  }
};

export const PreventsAddingExistingOrganizationMember: OrganizationInviteFormStory = {
  args: {
    mode: 'organization' as const,
    organizationMembers: mockOrganizationMembers,
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  } satisfies OrganizationInviteFormBaseProps,
  parameters: {
    msw: {
      handlers: [
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspacesHandler(mockWorkspaces),
        createUserHandlerWithRole('ADMIN')
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const errorMessage = canvas.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent(
        /john\.doe@example\.com is already a member of this organization/i
      );
      expect(
        canvas.queryByRole('group', { name: 'Email: john.doe@example.com' })
      ).not.toBeInTheDocument();
      expect(input).toHaveValue('john.doe@example.com');
    });
  }
};

export const PreventsPastingExistingWorkspaceMembers: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste(
      'new.user@example.com,existing.workspace.member@example.com,another.new@example.com'
    );

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: new.user@example.com' })
      ).toBeInTheDocument();
      expect(
        canvas.getByRole('group', { name: 'Email: another.new@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('existing.workspace.member@example.com');
      const errorMessages = canvas.getAllByRole('alert');
      expect(errorMessages.length).toBeGreaterThan(0);
      const existingMemberError = errorMessages.find((msg) =>
        msg.textContent?.includes('existing.workspace.member@example.com')
      );
      expect(existingMemberError).toBeInTheDocument();
      expect(existingMemberError).toHaveTextContent(/is already a member of this workspace/i);
    });
  }
};

export const PreventsPastingExistingOrganizationMembers: OrganizationInviteFormStory = {
  args: {
    mode: 'organization' as const,
    organizationMembers: mockOrganizationMembers,
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  } satisfies OrganizationInviteFormBaseProps,
  parameters: {
    msw: {
      handlers: [
        createOrganizationMembersHandler(mockOrganizationMembers),
        createWorkspacesHandler(mockWorkspaces),
        createUserHandlerWithRole('ADMIN')
      ]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('new.user@example.com,john.doe@example.com,jane.smith@example.com');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: new.user@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('john.doe@example.com,jane.smith@example.com');
      const errorMessages = canvas.getAllByRole('alert');
      expect(errorMessages.length).toBeGreaterThan(0);
      const existingMemberError = errorMessages.find((msg) =>
        msg.textContent?.includes('john.doe@example.com')
      );
      expect(existingMemberError).toBeInTheDocument();
      expect(existingMemberError).toHaveTextContent(/are already members of this organization/i);
    });
  }
};

export const ShowsBothInvalidEmailsAndExistingMembersErrors: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste(
      'valid@example.com,invalid-email,existing.workspace.member@example.com,another-invalid'
    );

    await waitFor(() => {
      expect(canvas.getByRole('group', { name: 'Email: valid@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue(
        'invalid-email,another-invalid,existing.workspace.member@example.com'
      );
      const errorMessages = canvas.getAllByRole('alert');
      expect(errorMessages.length).toBe(2);
      expect(errorMessages[0]).toHaveTextContent(/Invalid emails: invalid-email, another-invalid/i);
      expect(errorMessages[1]).toHaveTextContent(
        /existing\.workspace\.member@example\.com is already a member of this workspace/i
      );
    });
  }
};

export const UsesOrganizationMemberRoleWhenAddingToWorkspace: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'jane.smith@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('jane.smith@example.com')).toBeInTheDocument();
      const roleButton = within(workspacesList).getByRole('button', { name: /select role/i });
      expect(roleButton).toHaveTextContent(/admin/i);
    });
  }
};

export const UsesOrganizationMemberRoleWhenPastingToWorkspace: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('jane.smith@example.com,john.doe@example.com,new.user@example.com');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('jane.smith@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText('new.user@example.com')).toBeInTheDocument();

      const janeRow = within(workspacesList).getByText('jane.smith@example.com').closest('li');
      if (janeRow) {
        const janeRoleButton = within(janeRow).getByRole('button', { name: /select role/i });
        expect(janeRoleButton).toHaveTextContent(/admin/i);
      }

      const johnRow = within(workspacesList).getByText('john.doe@example.com').closest('li');
      if (johnRow) {
        const johnRoleButton = within(johnRow).getByRole('button', { name: /select role/i });
        expect(johnRoleButton).toHaveTextContent(/user/i);
      }

      const newUserRow = within(workspacesList).getByText('new.user@example.com').closest('li');
      if (newUserRow) {
        const newUserRoleButton = within(newUserRow).getByRole('button', { name: /select role/i });
        expect(newUserRoleButton).toHaveTextContent(/user/i);
      }
    });
  }
};

export const UsesDefaultUserRoleForNonOrganizationMembers: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'new.user@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('new.user@example.com')).toBeInTheDocument();
      const roleButton = within(workspacesList).getByRole('button', { name: /select role/i });
      expect(roleButton).toHaveTextContent(/user/i);
    });
  }
};

// ============================================================================
// Form Submission & Button States Tests
// ============================================================================

export const SubmitButtonDisabledWhenNoInvites: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    expect(submitButton).toBeDisabled();
  }
};

export const SubmitButtonEnabledWhenInvitesExist: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const submitButton = canvas.getByRole('button', { name: /invite members/i });
      expect(submitButton).toBeEnabled();
    });
  }
};

export const CancelButtonCallsOnClose: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cancelButton = canvas.getByRole('button', { name: /cancel/i });
    await userEvent.click(cancelButton);
    expect(onCloseMock).toHaveBeenCalledTimes(1);
  }
};

export const FormSubmissionCallsOnSubmitWithCorrectData: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmitMock).toHaveBeenCalledTimes(1);
      const [firstCall] = onSubmitMock.mock.calls as unknown as [Invite[]];
      expect(firstCall).toHaveLength(1);
      const [args] = firstCall;
      // john.doe@example.com is a USER in the organization, so role should be USER
      expect(args).toMatchObject([
        {
          email: 'john.doe@example.com',
          role: 'USER',
          workspaceIds: [WORKSPACE_ID]
        }
      ]);
    });
  }
};

export const FormSubmissionPreservesOrganizationMemberRoles: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    // Add jane.smith@example.com who is an ADMIN in the organization
    await userEvent.type(input, 'jane.smith@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: jane.smith@example.com' })
      ).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmitMock).toHaveBeenCalledTimes(1);
      const [firstCall] = onSubmitMock.mock.calls as unknown as [Invite[]];
      expect(firstCall).toHaveLength(1);
      const [args] = firstCall;
      // jane.smith@example.com is an ADMIN in the organization, so role should be ADMIN
      expect(args).toMatchObject([
        {
          email: 'jane.smith@example.com',
          role: 'ADMIN',
          workspaceIds: [WORKSPACE_ID]
        }
      ]);
    });
  }
};

export const FormSubmissionErrorHandling: WorkspaceInviteFormStory = {
  args: {
    onSubmit: fn(async () => {
      throw new Error('Network error occurred');
    })
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      const errorMessage = canvas.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent('Network error occurred');
    });
  }
};

export const FormSubmissionGenericErrorHandling: WorkspaceInviteFormStory = {
  args: {
    onSubmit: fn(async () => {
      throw 'String error';
    })
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(
        canvas.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      const errorMessage = canvas.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveTextContent(/failed to invite members/i);
    });
  }
};

// ============================================================================
// InviteMemberRow Display & Interaction Tests
// ============================================================================

export const WorkspacesAndRolesSectionAppearsWhenEmailsAdded: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.queryByText(/workspaces and roles/i)).not.toBeInTheDocument();

    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(canvas.getByText(/workspaces and roles/i)).toBeInTheDocument();
    });
  }
};

export const WorkspacesAndRolesSectionHiddenWhenNoInvites: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    expect(canvas.queryByText(/workspaces and roles/i)).not.toBeInTheDocument();
  }
};

export const InviteMemberRowRendersForEachAddedEmail: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await userEvent.clear(input);
    await userEvent.type(input, 'jane.smith@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText('jane.smith@example.com')).toBeInTheDocument();
    });
  }
};

export const RoleChangeUpdatesInviteRole: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'non-existing@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('non-existing@example.com')).toBeInTheDocument();
    });

    await waitFor(async () => {
      const roleButton = canvas.getByRole('button', { name: /select role/i });
      await userEvent.click(roleButton);
    });

    await waitFor(async () => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
      const adminOption = within(menu).getByText('Admin');
      await userEvent.click(adminOption);
    });

    await waitFor(() => {
      const roleButton = canvas.getByRole('button', { name: /select role/i });
      expect(roleButton).toHaveTextContent(/admin/i);
    });
  }
};

export const RemoveButtonOnRowRemovesInvite: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
      const removeButton = within(workspacesList).getByLabelText('Remove john.doe@example.com');
      await userEvent.click(removeButton);
    });

    await waitFor(() => {
      expect(canvas.queryByText('john.doe@example.com')).not.toBeInTheDocument();
    });
  }
};

export const ExistingMemberRoleSelectorDisabled: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
    });

    await waitFor(async () => {
      expect(canvas.getByRole('button', { name: /select role/i })).toBeDisabled();
    });
  }
};

// ============================================================================
// Email Management Integration Tests
// ============================================================================

export const AddingEmailCreatesRowWithDefaultRole: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
      const roleButtons = within(workspacesList).getAllByRole('button', { name: /select role/i });
      expect(roleButtons.length).toBeGreaterThan(0);
    });
  }
};

export const RemovingEmailViaChipRemovesRow: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
    });

    const chipRemoveButton = canvas
      .getByRole('group', { name: 'Email: john.doe@example.com' })
      .querySelector('button[aria-label*="Remove"]');

    if (chipRemoveButton) {
      await userEvent.click(chipRemoveButton);
    }

    await waitFor(() => {
      expect(canvas.queryByText('john.doe@example.com')).not.toBeInTheDocument();
    });
  }
};

export const RemovingEmailViaRowButtonRemovesChip: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(async () => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('john.doe@example.com')).toBeInTheDocument();
      const rowRemoveButton = within(workspacesList).getByRole('button', {
        name: /remove john.doe@example.com/i
      });
      await userEvent.click(rowRemoveButton);
    });

    await waitFor(() => {
      expect(
        canvas.queryByRole('group', { name: 'Email: john.doe@example.com' })
      ).not.toBeInTheDocument();
    });
  }
};

// ============================================================================
// Full User Flow Tests
// ============================================================================

export const CompleteFlowAddEmailChangeRoleSubmit: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Add email
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'non-existing@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('non-existing@example.com')).toBeInTheDocument();
    });

    // Change role
    await waitFor(async () => {
      const roleButton = canvas.getByRole('button', { name: /select role/i });
      await userEvent.click(roleButton);
    });

    await waitFor(async () => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
      const adminOption = within(screen.getByRole('menu')).getByText('Admin');
      await userEvent.click(adminOption);
    });

    await waitFor(() => {
      const roleButton = canvas.getByRole('button', { name: /select role/i });
      expect(roleButton).toHaveTextContent(/admin/i);
    });

    // Submit
    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmitMock).toHaveBeenCalledTimes(1);
      const [firstCall] = onSubmitMock.mock.calls as unknown as [Invite[]];
      expect(firstCall).toHaveLength(1);
      const [args] = firstCall;
      expect(args).toMatchObject([
        {
          email: 'non-existing@example.com',
          role: 'ADMIN',
          workspaceIds: [WORKSPACE_ID]
        }
      ]);
    });
  }
};

export const CompleteFlowPasteMultipleEmailsSetRolesSubmit: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Paste multiple emails
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('non-existing1@example.com,non-existing2@example.com');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('non-existing1@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText('non-existing2@example.com')).toBeInTheDocument();
    });

    // Change roles for both
    await waitFor(async () => {
      const roleButtons = canvas.getAllByRole('button', { name: /select role/i });
      expect(roleButtons.length).toBe(2);
      const email1RoleButton = roleButtons[0];
      await userEvent.click(email1RoleButton);
      await waitFor(async () => {
        const menu = screen.getByRole('menu');
        expect(menu).toBeInTheDocument();
        const adminOption = within(menu).getByText('Admin');
        await userEvent.click(adminOption);
        expect(email1RoleButton).toHaveTextContent(/admin/i);
      });

      const email2RoleButton = roleButtons[1];
      await userEvent.click(email2RoleButton);
      await waitFor(async () => {
        const menu = screen.getByRole('menu');
        expect(menu).toBeInTheDocument();
        const guestOption = within(menu).getByText('Guest');
        await userEvent.click(guestOption);
        expect(email2RoleButton).toHaveTextContent(/guest/i);
      });
    });

    // Submit
    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSubmitMock).toHaveBeenCalledTimes(1);
      expect(onSubmitMock.mock.calls.length).toBeGreaterThan(0);
      const firstCall = onSubmitMock.mock.calls[0] as unknown as [Invite[]] | undefined;
      const rawCallArgs = firstCall ? firstCall[0] : undefined;
      expect(rawCallArgs).toBeDefined();
      if (!rawCallArgs || rawCallArgs.length < 2) return;
      const firstInvite = rawCallArgs[0];
      const secondInvite = rawCallArgs[1];
      expect(firstInvite).toBeDefined();
      expect(secondInvite).toBeDefined();
      expect(firstInvite).toMatchObject({
        email: 'non-existing1@example.com',
        role: 'ADMIN',
        workspaceIds: [WORKSPACE_ID]
      });
      expect(secondInvite).toMatchObject({
        email: 'non-existing2@example.com',
        role: 'GUEST',
        workspaceIds: [WORKSPACE_ID]
      });
    });
  }
};

// ============================================================================
// Organization Mode Tests
// ============================================================================

export const OrganizationModeShowsWorkspaceSelector: OrganizationInviteFormStory = {
  args: {
    mode: 'organization' as const,
    organizationMembers: mockOrganizationMembers,
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  } satisfies OrganizationInviteFormBaseProps,
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN'), createWorkspacesHandler(mockWorkspaces)]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'new.user@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('new.user@example.com')).toBeInTheDocument();
      expect(within(workspacesList).getByText(/select workspaces/i)).toBeInTheDocument();
    });

    const workspaceSelectorButton = within(
      canvas.getByRole('list', { name: /workspaces and roles/i })
    ).getByRole('button', { name: /select workspaces/i });
    await userEvent.click(workspaceSelectorButton);

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const workspace1Option = screen.getByText('Workspace 1');
    await userEvent.click(workspace1Option);

    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });

    const workspace2Option = screen.getByText('Workspace 2');
    await userEvent.click(workspace2Option);

    // Close the menu by clicking outside to avoid portal interference with accessibility queries
    // When the dropdown menu is open (especially if rendered in a portal), it can interfere
    // with accessibility queries for elements in the main component tree
    await userEvent.click(canvasElement);

    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText(/2 workspaces/i)).toBeInTheDocument();
    });
  }
};

export const WorkspaceSelectorShowsErrorState: OrganizationInviteFormStory = {
  args: {
    mode: 'organization' as const,
    organizationMembers: mockOrganizationMembers,
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  } satisfies OrganizationInviteFormBaseProps,
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN'), createWorkspacesHandler(mockWorkspaces)]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'new.user@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('new.user@example.com')).toBeInTheDocument();
    });

    const submitButton = canvas.getByRole('button', { name: /invite members/i });
    await userEvent.click(submitButton);

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      const workspaceSelectorButton = within(workspacesList).getByRole('button', {
        name: /select workspaces/i
      });
      expect(workspaceSelectorButton).toHaveClass('border-red-500');
    });
  }
};

export const WorkspaceSelectorHiddenInWorkspaceMode: WorkspaceInviteFormStory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'new.user@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      const workspacesList = canvas.getByRole('list', { name: /workspaces and roles/i });
      expect(within(workspacesList).getByText('new.user@example.com')).toBeInTheDocument();
      expect(within(workspacesList).queryByText(/select workspaces/i)).not.toBeInTheDocument();
    });
  }
};

export const OrganizationModeNoAutocomplete: OrganizationInviteFormStory = {
  args: {
    mode: 'organization' as const,
    organizationMembers: mockOrganizationMembers,
    renderWorkspaceSelect: ({ workspaceIds, onChange, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    onSubmit: onSubmitMock,
    onClose: onCloseMock
  } satisfies OrganizationInviteFormBaseProps,
  parameters: {
    msw: {
      handlers: [createUserHandlerWithRole('ADMIN'), createWorkspacesHandler(mockWorkspaces)]
    }
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, 'john');

    // Wait a bit to ensure autocomplete would have appeared if it was enabled
    await waitFor(
      () => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      },
      { timeout: 500 }
    );

    // Type more to ensure autocomplete still doesn't appear
    await userEvent.type(input, '.doe@example.com');
    await waitFor(
      () => {
        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      },
      { timeout: 500 }
    );
  }
};
