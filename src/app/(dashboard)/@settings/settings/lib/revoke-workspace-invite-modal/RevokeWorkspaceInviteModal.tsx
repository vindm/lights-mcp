import { toast } from 'react-toastify';
import { useDeleteWorkspaceInvite } from '#/packages/api/workspace';
import { ConfirmModal } from '#/packages/ui';
import { WorkspaceMemberPending } from '#/packages/workspace/types/WorkspaceMember';
import { invariant } from '#/src/utils/invariant';

export type RevokeWorkspaceInviteModalProps = {
  isOpen: boolean;
  member: WorkspaceMemberPending;
  onClose: () => void;
};

export const RevokeWorkspaceInviteModal = ({
  isOpen,
  member,
  onClose
}: RevokeWorkspaceInviteModalProps) => {
  const { mutateAsync: revokeWorkspaceInvite, isPending: isRevokeWorkspaceInviteLoading } =
    useDeleteWorkspaceInvite();

  const handleConfirm = async () => {
    try {
      invariant(member.inviteId, 'Invite ID is required');

      await revokeWorkspaceInvite({ params: { inviteId: member.inviteId } });
      onClose();
    } catch (error) {
      toast.error('Failed to revoke workspace invite.');
      console.error(error);
    }
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      title='Revoke workspace invite'
      message={
        <p>
          Revoking this invite will prevent this person from joining this workspace.
          <br />
          <br />
          Are you sure you want to revoke the invite for
          <span className='font-medium'> {member.email}</span>?
        </p>
      }
      confirmLabel='Revoke'
      confirmLoadingLabel='Revoking...'
      isSubmitting={isRevokeWorkspaceInviteLoading}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
};
