'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { OrganizationMember } from '#/packages/api/organization';
import { Role } from '#/packages/permissions/permissions';
import { Button, FormField, pluralize } from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { InviteEmailsInput } from '../invite-emails-input';
import { InviteMemberRow, InviteMemberRowProps } from '../invite-member-row';
import {
  InvitesFormData,
  invitesFormEmailSchema,
  invitesFormSchema
} from './InviteFormBase.schema';

type Invite = InvitesFormData['invites'][number];

type InviteFormBasePropsBase = {
  onSubmit: (invites: Invite[]) => Promise<void>;
  onClose: () => void;
  failedInvites?: Invite[];
  organizationMembers: OrganizationMember[];
};

export type WorkspaceInviteFormBaseProps = InviteFormBasePropsBase & {
  mode: 'workspace';
  workspaceId: string;
  workspaceMembers: WorkspaceMember[];
};

export type OrganizationInviteFormBaseProps = InviteFormBasePropsBase & {
  mode: 'organization';
  renderWorkspaceSelect: InviteMemberRowProps['renderWorkspaceSelect'];
};

export type InviteFormBaseProps = WorkspaceInviteFormBaseProps | OrganizationInviteFormBaseProps;

export const InviteFormBase = ({
  onSubmit,
  onClose,
  organizationMembers,
  failedInvites = [],
  ...props
}: InviteFormBaseProps) => {
  const isWorkspaceMode = props.mode === 'workspace';
  const isOrganizationMode = props.mode === 'organization';
  const workspaceId = isWorkspaceMode ? props.workspaceId : undefined;
  const renderWorkspaceSelect = isOrganizationMode ? props.renderWorkspaceSelect : undefined;
  // since mode doesn't change, workspaceMembers and organizationMembers are not expected to change
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const workspaceMembers = isWorkspaceMode ? props.workspaceMembers : [];
  // eslint-disable-next-line react-hooks/exhaustive-deps

  const [searchTerm, setSearchTerm] = useState('');
  const existingMemberEmails = useMemo(() => {
    if (isWorkspaceMode) {
      return new Set(workspaceMembers.map((member) => member.email.toLowerCase()));
    } else {
      // Organization mode: check against organization members
      return new Set(organizationMembers.map((member) => member.email.toLowerCase()));
    }
  }, [isWorkspaceMode, workspaceMembers, organizationMembers]);

  // Helper to get organization member role by email (for workspace mode)
  const getOrganizationMemberRole = useCallback(
    (email: string): Role => {
      if (isOrganizationMode) {
        return 'USER';
      }
      const member = organizationMembers.find((m) => m.email.toLowerCase() === email.toLowerCase());
      return member?.role || 'USER';
    },
    [isOrganizationMode, organizationMembers]
  );

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
    setValue,
    watch,
    trigger
  } = useForm<InvitesFormData>({
    resolver: zodResolver(invitesFormSchema),
    defaultValues: {
      invites: failedInvites || []
    }
  });

  const {
    fields: inviteFields,
    append: appendInvite,
    remove: removeInvite
  } = useFieldArray({
    control,
    name: 'invites'
  });

  const invites = watch('invites');
  const emails = inviteFields.map((invite) => invite.email);

  const autocompleteEmailOptions = useMemo(() => {
    if (!isWorkspaceMode) {
      return [];
    }

    return organizationMembers
      .filter((member) => {
        const email = member.email.toLowerCase();
        return (
          email.includes(searchTerm.toLowerCase()) &&
          !emails.includes(member.email) &&
          !existingMemberEmails.has(email)
        );
      })
      .map((member) => member.email);
  }, [isWorkspaceMode, searchTerm, organizationMembers, emails, existingMemberEmails]);

  const originalInviteFieldsLengthRef = useRef<number | null>(null);
  useEffect(() => {
    if (failedInvites.length > 0) {
      // Capture the original length when failedInvites first appears
      // This ref persists even after setValue updates inviteFields
      if (originalInviteFieldsLengthRef.current === null) {
        originalInviteFieldsLengthRef.current = inviteFields.length;
      }

      const message =
        failedInvites.length === originalInviteFieldsLengthRef.current
          ? 'Invitations failed. Verify the emails and retry.'
          : 'Invitation failed for these members. Verify the emails and retry.';

      setError('root', { message });
    } else {
      originalInviteFieldsLengthRef.current = null;
    }
    // Only depend on failedInvites.length to capture the original length
    // We intentionally don't include inviteFields.length to avoid re-running when setValue updates it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failedInvites.length, setError]);

  useEffect(() => {
    if (failedInvites.length > 0) {
      setValue('invites', failedInvites);
    }
  }, [failedInvites, setValue]);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const applyToEmail = useCallback(
    (email: string, callback: (index: number) => void) => {
      const index = inviteFields.findIndex((invite) => invite.email === email);
      if (index !== -1) {
        callback(index);
      }
    },
    [inviteFields]
  );

  const handleEmailAdd = useCallback(
    async (email: string) => {
      const { success, data: validEmail, error } = invitesFormEmailSchema.safeParse(email);

      if (!success) {
        setError('root', {
          message: error.issues[0]?.message
        });
        return;
      }

      const emailLower = validEmail.toLowerCase();
      if (existingMemberEmails.has(emailLower)) {
        const memberType = isWorkspaceMode ? 'workspace' : 'organization';
        setError('root', {
          message: `${validEmail} is already a member of this ${memberType}`
        });
        return;
      }

      const workspaceIds = workspaceId ? [workspaceId] : [];
      const role = getOrganizationMemberRole(validEmail);
      appendInvite({
        email: validEmail,
        role,
        workspaceIds: workspaceIds
      });
      clearErrors('root');
    },
    [
      appendInvite,
      workspaceId,
      setError,
      clearErrors,
      existingMemberEmails,
      isWorkspaceMode,
      getOrganizationMemberRole
    ]
  );

  const handleEmailsPaste = useCallback(
    (emails: string[]): string[] => {
      const validEmails: string[] = [];
      const invalidEmails: string[] = [];
      const existingMemberEmailsList: string[] = [];

      emails.forEach((email) => {
        const validation = invitesFormEmailSchema.safeParse(email);
        if (validation.success) {
          if (existingMemberEmails.has(validation.data.toLowerCase())) {
            existingMemberEmailsList.push(validation.data);
          } else {
            validEmails.push(validation.data);
          }
        } else {
          invalidEmails.push(email);
        }
      });

      validEmails.forEach((email) => {
        const workspaceIds = workspaceId ? [workspaceId] : [];
        const role = getOrganizationMemberRole(email);
        appendInvite({
          email,
          role,
          workspaceIds
        });
      });

      const errorMessages: string[] = [];
      if (invalidEmails.length > 0) {
        errorMessages.push(
          `Invalid ${pluralize(invalidEmails.length, 'email')}: ${invalidEmails.join(', ')}`
        );
      }
      if (existingMemberEmailsList.length > 0) {
        const memberType = isWorkspaceMode ? 'workspace' : 'organization';
        const memberCount = existingMemberEmailsList.length;
        const isPlural = memberCount > 1;
        errorMessages.push(
          `${existingMemberEmailsList.join(', ')} ${isPlural ? 'are' : 'is'} already ${
            isPlural ? '' : 'a '
          }${pluralize(memberCount, 'member')} of this ${memberType}`
        );
      }

      if (errorMessages.length > 0) {
        setError('root', {
          message: errorMessages.join('\n')
        });
      } else {
        clearErrors('root');
      }

      return [...invalidEmails, ...existingMemberEmailsList];
    },
    [
      workspaceId,
      appendInvite,
      setError,
      clearErrors,
      existingMemberEmails,
      isWorkspaceMode,
      getOrganizationMemberRole
    ]
  );

  const handleEmailRemove = useCallback(
    (email: string) => {
      applyToEmail(email, (index) => removeInvite(index));
    },
    [applyToEmail, removeInvite]
  );

  const handleRoleChange = useCallback(
    (email: string, role: Role) => {
      applyToEmail(email, (index) => setValue(`invites.${index}.role`, role));
    },
    [applyToEmail, setValue]
  );

  const handleWorkspaceIdsChange = useCallback(
    (email: string, workspaceIds: string[]) => {
      applyToEmail(email, (index) => {
        setValue(`invites.${index}.workspaceIds`, workspaceIds);
        trigger(`invites.${index}.workspaceIds`);
      });
    },
    [applyToEmail, setValue, trigger]
  );

  const handleErrorClear = useCallback(() => {
    clearErrors('root');
  }, [clearErrors]);

  const handleFormSubmit = useCallback(
    async (data: InvitesFormData) => {
      try {
        await onSubmit(data.invites);
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to invite members. Please try again.';
        setError('root', {
          message: errorMessage
        });
      }
    },
    [onSubmit, setError]
  );

  const isSubmitDisabled = inviteFields.length === 0 || isSubmitting;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className='flex flex-col gap-6'>
      <FormField
        label='Emails'
        errors={errors.root?.message ? errors.root.message.split('\n') : []}
      >
        <InviteEmailsInput
          value={emails}
          onEmailRemove={handleEmailRemove}
          onEmailAdd={handleEmailAdd}
          onEmailsPaste={handleEmailsPaste}
          onErrorClear={handleErrorClear}
          {...(isWorkspaceMode && {
            autocompleteEmailOptions,
            onSearch: handleSearch
          })}
        />
      </FormField>

      {inviteFields.length > 0 && (
        <div className='flex flex-col'>
          <FormField label='Workspaces and roles'>
            <ul className='px-2 flex flex-col' role='list' aria-label='Workspaces and roles'>
              {invites.map((invite, index) => {
                const isExistingMember = organizationMembers.some(
                  (member) => member.email.toLowerCase() === invite.email.toLowerCase()
                );

                return (
                  <InviteMemberRow
                    key={inviteFields[index].id}
                    email={invite.email}
                    role={invite.role}
                    workspaceIds={invite.workspaceIds}
                    isExistingMember={isExistingMember}
                    onRoleChange={(role) => handleRoleChange(invite.email, role)}
                    onWorkspaceIdsChange={(workspaceIds) =>
                      handleWorkspaceIdsChange(invite.email, workspaceIds)
                    }
                    onRemove={() => handleEmailRemove(invite.email)}
                    renderWorkspaceSelect={renderWorkspaceSelect}
                    isWorkspaceError={!!errors.invites?.[index]?.workspaceIds?.message}
                  />
                );
              })}
            </ul>
          </FormField>
        </div>
      )}

      <div className='flex justify-end gap-2 mt-4'>
        <Button
          size='md'
          color='neutral'
          weight='ghost'
          type='button'
          onClick={onClose}
          isDisabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          size='md'
          color='primary'
          type='submit'
          isLoading={isSubmitting}
          isDisabled={isSubmitDisabled}
        >
          {isSubmitting ? 'Inviting...' : 'Invite members'}
        </Button>
      </div>
    </form>
  );
};
