import { toast } from 'react-toastify';
import { useDeleteWorkspaceMember } from '#/packages/api/workspace';
import { ConfirmModal } from '#/packages/ui';
import { WorkspaceMemberAccepted } from '#/packages/workspace/types/WorkspaceMember';
import { invariant } from '#/src/utils/invariant';

export type RemoveWorkspaceMemberModalProps = {
  isOpen: boolean;
  member: WorkspaceMemberAccepted;
  onClose: () => void;
};

export const RemoveWorkspaceMemberModal = ({
  isOpen,
  member,
  onClose
}: RemoveWorkspaceMemberModalProps) => {
  const { mutateAsync: deleteMember, isPending: isDeleteMemberLoading } =
    useDeleteWorkspaceMember();

  const handleConfirm = async () => {
    try {
      invariant(member.memberId, 'Member ID is required');

      await deleteMember({ params: { memberId: member.memberId } });
      onClose();
    } catch (error) {
      toast.error('Failed to remove workspace member.');
      console.error(error);
    }
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      title='Remove workspace member'
      message={
        <p>
          Removing this member will revoke their access to this workspace.
          <br />
          <br />
          Are you sure you want to remove
          <span className='font-medium'> {member.email}</span>?
        </p>
      }
      confirmLabel='Remove'
      confirmLoadingLabel='Removing...'
      isSubmitting={isDeleteMemberLoading}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
};
