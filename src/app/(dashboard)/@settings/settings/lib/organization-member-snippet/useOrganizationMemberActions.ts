import { PaperAirplaneIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useCallback, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { OrganizationMember, useResendOrganizationInvite } from '#/packages/api/organization';
import { Role, hasPermission } from '#/packages/permissions';
import { MenuProps } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';

type UseOrganizationMemberActionsParams = {
  user?: OrganizationMember;
};

type UseOrganizationMemberActionsReturn = {
  actions: NonUndefined<MenuProps['items']>;
  activeActionModal: 'remove-member' | 'revoke-invite' | null;
  setActiveActionModal: (modal: 'remove-member' | 'revoke-invite' | null) => void;
};

export const useOrganizationMemberActions = ({
  user
}: UseOrganizationMemberActionsParams): UseOrganizationMemberActionsReturn => {
  const [activeActionModal, setActiveActionModal] =
    useState<UseOrganizationMemberActionsReturn['activeActionModal']>(null);

  const { data: currentUser } = useUserQuery();

  const { mutateAsync: resendInvitation } = useResendOrganizationInvite();

  const handleInviteResend = useCallback(async () => {
    if (user?.accepted || !user?.inviteId) {
      console.error('[useOrganizationMemberActions] Invite ID is required for resending invite');
      return;
    }

    try {
      await resendInvitation({ params: { inviteId: user.inviteId } });
      toast.success('Invite was resent successfully');
    } catch (error) {
      toast.error('Failed to resend invite');
    }
  }, [resendInvitation, user]);

  const actions: UseOrganizationMemberActionsReturn['actions'] = useMemo(() => {
    const currentUserRole = currentUser?.user?.role as Role | undefined;

    if (!user || !currentUserRole) {
      return [];
    }

    const canRemoveMemberOrInvokeInvite =
      hasPermission(currentUserRole, 'USER') && hasPermission(currentUserRole, user.role);

    const canResendInvite = hasPermission(currentUserRole, 'USER');

    if (user.accepted && canRemoveMemberOrInvokeInvite) {
      return [
        {
          id: 'remove-organization-member',
          label: 'Remove member',
          icon: TrashIcon,
          onClick: () => setActiveActionModal('remove-member')
        }
      ];
    }

    return [
      ...(canResendInvite
        ? [
            {
              id: 'resend-organization-invite',
              label: 'Resend invite',
              icon: PaperAirplaneIcon,
              iconProps: { className: '-rotate-45' },
              onClick: () => handleInviteResend()
            }
          ]
        : []),
      ...(canRemoveMemberOrInvokeInvite
        ? [
            {
              id: 'revoke-organization-invite',
              label: 'Revoke invite',
              icon: TrashIcon,
              onClick: () => setActiveActionModal('revoke-invite')
            }
          ]
        : [])
    ];
  }, [currentUser?.user?.role, user, handleInviteResend]);

  return {
    actions,
    activeActionModal,
    setActiveActionModal
  };
};
