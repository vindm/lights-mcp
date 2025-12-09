import { PaperAirplaneIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useCallback, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { Role, hasPermission } from '#/packages/permissions';
import { MenuProps } from '#/packages/ui';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { useResendInvitationMutation } from '#/packages/workspace-member/queries/useResendInvitationMutation';

type UseWorkspaceMemberActionsParams = {
  user?: WorkspaceMember;
};

type UseWorkspaceMemberActionsReturn = {
  actions: NonUndefined<MenuProps['items']>;
  activeActionModal: 'remove-member' | 'revoke-invite' | null;
  setActiveActionModal: (modal: 'remove-member' | 'revoke-invite' | null) => void;
};

export const useWorkspaceMemberActions = ({
  user
}: UseWorkspaceMemberActionsParams): UseWorkspaceMemberActionsReturn => {
  const [activeActionModal, setActiveActionModal] =
    useState<UseWorkspaceMemberActionsReturn['activeActionModal']>(null);

  const { data: currentUser } = useUserQuery();

  const { mutateAsync: resendInvitation } = useResendInvitationMutation(
    user?.accepted ? undefined : user?.inviteId
  );

  const handleInviteResend = useCallback(async () => {
    if (user?.accepted || !user?.inviteId) {
      console.error('[useWorkspaceMemberActions] Invite ID is required for resending invite');
      return;
    }

    try {
      await resendInvitation();
      toast.success('Invitation resent successfully');
    } catch (error) {
      toast.error('Failed to resend invitation');
    }
  }, [resendInvitation, user]);

  const actions: UseWorkspaceMemberActionsReturn['actions'] = useMemo(() => {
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
          id: 'remove-workspace-member',
          label: 'Remove member',
          icon: TrashIcon,
          onClick: () => setActiveActionModal('remove-member')
        }
      ];
    }

    return [
      ...(canResendInvite && !user.accepted
        ? [
            {
              id: 'resend-workspace-invite',
              label: 'Resend invite',
              icon: PaperAirplaneIcon,
              iconProps: { className: '-rotate-45' },
              onClick: () => handleInviteResend()
            }
          ]
        : []),
      ...(canRemoveMemberOrInvokeInvite && !user.accepted
        ? [
            {
              id: 'revoke-workspace-invite',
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
