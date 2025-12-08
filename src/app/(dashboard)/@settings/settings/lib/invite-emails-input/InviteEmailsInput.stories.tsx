import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, screen, userEvent, waitFor } from '@storybook/test';
import { HttpResponse, http } from 'msw';
import React, { useMemo, useState } from 'react';
import { z } from 'zod';
import { OrganizationMember } from '#/packages/api/organization';
import { FormField } from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { WorkspaceProvider } from '#/src/libs/session/workspace/WorkspaceProvider';
import { InviteEmailsInput, InviteEmailsInputProps } from './InviteEmailsInput';

const emailSchema = z.string().email('Invalid email address');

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

const meta = {
  title: 'Settings/InviteMembersEmailInput',
  component: InviteEmailsInput,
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
        http.get('*/organizations/:organizationId/members', () => {
          return HttpResponse.json(mockOrganizationMembers);
        }),
        http.get('*/workspace/:workspaceId/member', () => {
          return HttpResponse.json(mockWorkspaceMembers);
        })
      ]
    }
  },
  args: {} as InviteEmailsInputProps,
  render: () => <InviteMembersEmailInputWrapper />
} satisfies Meta<typeof InviteEmailsInput>;

export default meta;

type Story = StoryObj<typeof meta>;

type InviteMembersEmailInputWrapperProps = {
  initialEmails?: string[];
  onEmailAddCallback?: (email: string) => void;
  onEmailRemoveCallback?: (email: string) => void;
  onEmailsPasteCallback?: (emails: string[]) => string[];
  onErrorClearCallback?: () => void;
  validateEmails?: boolean;
  showFormField?: boolean;
};

const InviteMembersEmailInputWrapper = ({
  initialEmails = [],
  onEmailAddCallback,
  onEmailRemoveCallback,
  onEmailsPasteCallback,
  onErrorClearCallback,
  validateEmails = false,
  showFormField = false
}: InviteMembersEmailInputWrapperProps) => {
  const [emails, setEmails] = useState<string[]>(initialEmails);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const autocompleteEmailOptions = useMemo(() => {
    return mockOrganizationMembers
      .filter((member) => member.email.toLowerCase().includes(searchTerm.toLowerCase()))
      .map((member) => member.email);
  }, [searchTerm]);

  const handleEmailAdd = (email: string) => {
    if (validateEmails) {
      const validation = emailSchema.safeParse(email);
      if (!validation.success) {
        setErrorMessage(validation.error.issues[0]?.message || 'Invalid email address');
        return;
      }

      setEmails((prev) => {
        if (prev.includes(email)) {
          return prev;
        }
        return [...prev, email];
      });
      setErrorMessage(null);
    } else {
      setEmails((prev) => {
        // Prevent duplicates (case-insensitive, as emails are case-insensitive)
        const isDuplicate = prev.some(
          (existingEmail) => existingEmail.toLowerCase() === email.toLowerCase()
        );
        if (isDuplicate) {
          return prev;
        }
        return [...prev, email];
      });
    }
    onEmailAddCallback?.(email);
  };

  const handleEmailRemove = (email: string) => {
    setEmails((prev) => prev.filter((e) => e !== email));
    onEmailRemoveCallback?.(email);
  };

  const handleEmailsPaste = (pastedEmails: string[]): string[] => {
    if (validateEmails) {
      const invalidEmails: string[] = [];
      pastedEmails.forEach((email) => {
        const validation = emailSchema.safeParse(email);
        if (!validation.success) {
          invalidEmails.push(email);
        } else {
          setEmails((prev) => {
            if (prev.includes(email)) {
              return prev;
            }
            return [...prev, email];
          });
        }
      });

      if (invalidEmails.length > 0) {
        setErrorMessage(
          `Invalid email${invalidEmails.length > 1 ? 's' : ''}: ${invalidEmails.join(', ')}`
        );
      } else {
        setErrorMessage(null);
      }

      return invalidEmails;
    } else {
      const invalidEmails = onEmailsPasteCallback ? onEmailsPasteCallback(pastedEmails) : [];
      const validEmails = pastedEmails.filter((e) => !invalidEmails.includes(e));
      setEmails((prev) => [...prev, ...validEmails]);
      return invalidEmails;
    }
  };

  const handleErrorClear = () => {
    if (validateEmails) {
      setErrorMessage(null);
    }
    onErrorClearCallback?.();
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const inputComponent = (
    <InviteEmailsInput
      value={emails}
      onEmailAdd={handleEmailAdd}
      onEmailRemove={handleEmailRemove}
      onEmailsPaste={handleEmailsPaste}
      onErrorClear={handleErrorClear}
      autocompleteEmailOptions={autocompleteEmailOptions}
      onSearch={handleSearch}
    />
  );

  if (showFormField) {
    return (
      <FormField label='Emails' errors={errorMessage ? [errorMessage] : []}>
        {inputComponent}
      </FormField>
    );
  }

  return inputComponent;
};

// ============================================================================
// 1. Adding Single Emails & Input State
// ============================================================================
export const AddEmailViaCommaSpace: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'john.doe@example.com, ');
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const AddEmailViaSingleSpace: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'jane.smith@example.com ');
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: jane.smith@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const TrimsWhitespaceBeforeDelimiter: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, '  alice@example.com, ');
    await waitFor(() => {
      expect(screen.getByRole('group', { name: 'Email: alice@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const AddEmailViaEnter: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'bob@example.com');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      expect(screen.getByRole('group', { name: 'Email: bob@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const AddEmailViaTab: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'charlie@example.com');
    await userEvent.keyboard('{Tab}');
    await waitFor(() => {
      expect(screen.getByRole('group', { name: 'Email: charlie@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const AddEmailViaBlur: Story = {
  play: async ({ canvasElement }) => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'new.user@example.com');
    await userEvent.click(canvasElement);
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: new.user@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const DoesNotAddEmailOnBlurWhenClickingAutocompleteMenuItem: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    const menuItem = screen.getByText('john.doe@example.com');
    await userEvent.click(menuItem);
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: john.doe@example.com' })
      ).toBeInTheDocument();
      expect(screen.queryByRole('group', { name: 'Email: joh' })).not.toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const HandlesVeryLongEmailAddress: Story = {
  play: async () => {
    const longEmail = 'a'.repeat(100) + '@example.com';
    const input = screen.getByRole('textbox');
    await userEvent.type(input, longEmail);
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      expect(screen.getByRole('group', { name: `Email: ${longEmail}` })).toBeInTheDocument();
    });
  }
};

// ============================================================================
// 2. Autocomplete Suggestions
// ============================================================================
export const OpensAutocompleteWhenInputLength3: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
  }
};

export const NoAutocompleteWhenInputLengthLessThan3: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'jo');
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

export const SelectsEmailFromAutocomplete: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'jane');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    const menuItem = screen.getByText('jane.smith@example.com');
    await userEvent.click(menuItem);
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: jane.smith@example.com' })
      ).toBeInTheDocument();
      expect(input).toHaveValue('');
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

export const ClosesAutocompleteAfterPaste: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    await userEvent.paste('email@example.com');
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

export const ClosesMenuOnClickOutside: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.click(document.body);
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

// ============================================================================
// 3. Bulk Email Operations (Paste)
// ============================================================================
export const PastesEmailsWithMixedDelimiters: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste(
      'email1@example.com,email2@example.com\nemail3@example.com email4@example.com'
    );
    await waitFor(() => {
      [
        'email1@example.com',
        'email2@example.com',
        'email3@example.com',
        'email4@example.com'
      ].forEach((email) => {
        expect(screen.getByRole('group', { name: `Email: ${email}` })).toBeInTheDocument();
      });
      expect(input).toHaveValue('');
    });
  }
};

export const TrimsPastedEmails: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('  email1@example.com  ,  email2@example.com  ');
    await waitFor(() => {
      ['email1@example.com', 'email2@example.com'].forEach((email) => {
        expect(screen.getByRole('group', { name: `Email: ${email}` })).toBeInTheDocument();
      });
      expect(input).toHaveValue('');
    });
  }
};

export const FiltersEmptyStringsFromPastedEmails: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('email1@example.com,,email2@example.com');
    await waitFor(() => {
      ['email1@example.com', 'email2@example.com'].forEach((email) => {
        expect(screen.getByRole('group', { name: `Email: ${email}` })).toBeInTheDocument();
      });
      expect(screen.queryByRole('group', { name: 'Email: ' })).not.toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const DeduplicatesPastedEmails: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('email1@example.com,email1@example.com,email2@example.com');
    await waitFor(() => {
      expect(screen.getAllByRole('group', { name: 'Email: email1@example.com' })).toHaveLength(1);
      expect(screen.getByRole('group', { name: 'Email: email2@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const FiltersExistingEmailsFromPasted: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['existing@example.com']} />,
  play: async () => {
    expect(screen.getByRole('group', { name: 'Email: existing@example.com' })).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('existing@example.com,new@example.com');
    await waitFor(() => {
      expect(screen.getAllByRole('group', { name: 'Email: existing@example.com' })).toHaveLength(1);
      expect(screen.getByRole('group', { name: 'Email: new@example.com' })).toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

export const ClearsInputAfterPasteIfAllValid: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('valid1@example.com,valid2@example.com');
    await waitFor(() => {
      ['valid1@example.com', 'valid2@example.com'].forEach((email) => {
        expect(screen.getByRole('group', { name: `Email: ${email}` })).toBeInTheDocument();
      });
      expect(input).toHaveValue('');
    });
  }
};

export const FocusesInputAfterPaste: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste('email@example.com');

    await waitFor(() => {
      expect(screen.getByRole('group', { name: `Email: email@example.com` })).toBeInTheDocument();
      expect(input).toHaveFocus();
    });
  }
};

// ============================================================================
// 4. Removing Emails
// ============================================================================
export const RemovesEmailChipViaXButton: Story = {
  parameters: {
    tags: ['autoremove']
  },
  render: () => <InviteMembersEmailInputWrapper initialEmails={['test@example.com']} />,
  play: async () => {
    expect(screen.getByRole('group', { name: 'Email: test@example.com' })).toBeInTheDocument();
    const removeButton = screen.getByLabelText('Remove test@example.com');
    await userEvent.click(removeButton);
    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Email: test@example.com' })
      ).not.toBeInTheDocument();
    });
  }
};

export const RemovesLastEmailViaBackspace: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['last@example.com']} />,
  play: async () => {
    expect(screen.getByRole('group', { name: 'Email: last@example.com' })).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Email: last@example.com' })
      ).not.toBeInTheDocument();
    });
  }
};

export const NoRemoveViaBackspaceIfInputHasText: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['existing@example.com']} />,
  play: async () => {
    const emailChip = screen.getByRole('group', { name: 'Email: existing@example.com' });
    expect(emailChip).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'text');
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => {
      expect(
        screen.getByRole('group', { name: 'Email: existing@example.com' })
      ).toBeInTheDocument();
    });
  }
};

export const FocusesInputAfterChipRemove: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['test@example.com']} />,
  play: async () => {
    const removeButton = screen.getByLabelText('Remove test@example.com');
    await userEvent.click(removeButton);

    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Email: test@example.com' })
      ).not.toBeInTheDocument();
    });

    const input = screen.getByRole('textbox');
    await waitFor(() => {
      expect(input).toHaveFocus();
    });
  }
};

export const KeepsInputFocusesAfterBackspaceRemove: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['last@example.com']} />,
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.keyboard('{Backspace}');
    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Email: last@example.com' })
      ).not.toBeInTheDocument();
    });
    expect(input).toHaveFocus();
  }
};

// ============================================================================
// 5. Duplicate Prevention
// ============================================================================
export const SilentlyIgnoresDuplicateEmail: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['existing@example.com']} />,
  play: async () => {
    expect(screen.getByRole('group', { name: 'Email: existing@example.com' })).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'existing@example.com');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      expect(screen.getAllByRole('group', { name: 'Email: existing@example.com' })).toHaveLength(1);
      expect(input).toHaveValue('');
    });
  }
};

export const ClearsInputAfterDuplicateAttempt: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['existing@example.com']} />,
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'existing@example.com');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      expect(input).toHaveValue('');
      // Only one chip should exist (no duplicate)
      expect(screen.getAllByRole('group', { name: 'Email: existing@example.com' })).toHaveLength(1);
    });
  }
};

export const KeepsInputFocusedAfterDuplicateAttempt: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['existing@example.com']} />,
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'existing@example.com');
    await userEvent.keyboard('{Enter}');
    await waitFor(() => {
      expect(input).toHaveFocus();
      expect(input).toHaveValue('');
    });
  }
};

export const HandlesCaseSensitiveDuplicateDetection: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['Test@Example.com']} />,
  play: async () => {
    expect(screen.getByRole('group', { name: 'Email: Test@Example.com' })).toBeInTheDocument();
    const input = screen.getByRole('textbox');

    await userEvent.type(input, 'Test@Example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getAllByRole('group', { name: 'Email: Test@Example.com' })).toHaveLength(1);
      expect(input).toHaveValue('');
    });

    // Verify that a case-different version is also treated as a duplicate (emails are case-insensitive)
    await userEvent.type(input, 'test@example.com');
    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getAllByRole('group', { name: 'Email: Test@Example.com' })).toHaveLength(1);
      expect(
        screen.queryByRole('group', { name: 'Email: test@example.com' })
      ).not.toBeInTheDocument();
      expect(input).toHaveValue('');
    });
  }
};

// ============================================================================
// 6. Focus & Keyboard Navigation
// ============================================================================
export const FocusesInputOnContainerClick: Story = {
  play: async () => {
    const container = screen.getByRole('textbox').closest('div[class*="flex flex-wrap"]');
    if (container) {
      await userEvent.click(container);
      await waitFor(() => {
        const input = screen.getByRole('textbox');
        expect(input).toHaveFocus();
      });
    }
  }
};

export const NoFocusOnChipClick: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['test@example.com']} />,
  play: async () => {
    const chip = screen.getByText('test@example.com');
    await userEvent.click(chip);
    await waitFor(() => {
      const input = screen.getByRole('textbox');
      expect(input).not.toHaveFocus();
    });
  }
};

export const NoFocusOnChipXButtonClick: Story = {
  render: () => <InviteMembersEmailInputWrapper initialEmails={['test@example.com']} />,
  play: async () => {
    const removeButton = screen.getByLabelText('Remove test@example.com');
    await userEvent.click(removeButton);
    // Focus should go to input after removal, not stay on button
    await waitFor(() => {
      const input = screen.getByRole('textbox');
      expect(input).toHaveFocus();
    });
  }
};

export const FocusesFirstMenuItemOnArrowDown: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => {
      const menuItems = screen.getAllByRole('menuitem');
      if (menuItems.length > 0) {
        expect(menuItems[0]).toHaveFocus();
      }
    });
  }
};

export const ClosesAutocompleteOnEscape: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'joh');
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBeInTheDocument();
    });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });
  }
};

// ============================================================================
// 7. Component Configuration & Accessibility
// ============================================================================
export const HasBrowserExtensionIgnoreAttributes: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('data-lpignore', 'true');
    expect(input).toHaveAttribute('data-1p-ignore', 'true');
    expect(input).toHaveAttribute('data-bwignore', 'true');
    expect(input).toHaveAttribute('data-dashlane-ignore', 'true');
    expect(input).toHaveAttribute('data-form-type', 'other');
  }
};

export const HasAutocompleteAndSpellCheckOff: Story = {
  play: async () => {
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('autocomplete', 'off');
    expect(input).toHaveAttribute('spellcheck', 'false');
  }
};

export const ShowsPlaceholderWhenNoEmails: Story = {
  play: async () => {
    const input = screen.getByPlaceholderText(/e\.g\. john\.doe@acme\.com/);
    expect(input).toBeVisible();
  }
};
