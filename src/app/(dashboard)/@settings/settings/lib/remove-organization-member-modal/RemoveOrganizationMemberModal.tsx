import { toast } from 'react-toastify';
import {
  OrganizationMemberAccepted,
  useDeleteOrganizationMember
} from '#/packages/api/organization';
import { invariant } from '#/src/utils/invariant';
import { ConfirmModal } from '../../../../../../../packages/ui/src/components/ConfirmModal';

export type RemoveOrganizationMemberModalProps = {
  isOpen: boolean;
  member: OrganizationMemberAccepted;
  onClose: () => void;
};

export const RemoveOrganizationMemberModal = ({
  isOpen,
  member,
  onClose
}: RemoveOrganizationMemberModalProps) => {
  const { mutateAsync: deleteOrganizationMember, isPending: isDeleteOrganizationMemberLoading } =
    useDeleteOrganizationMember();

  const handleConfirm = async () => {
    try {
      invariant(member.memberId, 'Member ID is required');
      await deleteOrganizationMember({ params: { memberId: member.memberId } });
      onClose();
    } catch (error) {
      toast.error('Failed to remove organization member.');
      console.error(error);
    }
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      title='Remove organization member'
      message={
        <p>
          Removing this member will revoke their access to every workspace in your organization.
          <br />
          <br />
          Are you sure you want to remove
          <span className='font-medium'> {member.email}</span>?
        </p>
      }
      confirmLabel='Remove'
      confirmLoadingLabel='Removing...'
      isSubmitting={isDeleteOrganizationMemberLoading}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
};
