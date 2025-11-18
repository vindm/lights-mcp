import { toast } from 'react-toastify';
import {
  OrganizationMemberPending,
  useDeleteOrganizationInvite
} from '#/packages/api/organization';
import { invariant } from '#/src/utils/invariant';
import { ConfirmModal } from '../../../../../../../packages/ui/src/components/ConfirmModal';

export type RevokeOrganizationInviteModalProps = {
  isOpen: boolean;
  member: OrganizationMemberPending;
  onClose: () => void;
};

export const RevokeOrganizationInviteModal = ({
  isOpen,
  member,
  onClose
}: RevokeOrganizationInviteModalProps) => {
  const { mutateAsync: revokeOrganizationInvite, isPending: isRevokeOrganizationInviteLoading } =
    useDeleteOrganizationInvite();

  const handleConfirm = async () => {
    try {
      invariant(member.email, 'Member email is required');
      await revokeOrganizationInvite({ params: { inviteId: member.inviteId } });
      onClose();
    } catch (error) {
      toast.error('Failed to revoke organization invite.');
      console.error(error);
    }
  };

  return (
    <ConfirmModal
      isOpen={isOpen}
      title='Revoke organization invite'
      message={
        <p>
          Revoking this invite will prevent this person from joining any workspace in your
          organization.
          <br />
          <br />
          Are you sure you want to revoke the invite for
          <span className='font-medium'> {member.email}</span>?
        </p>
      }
      confirmLabel='Revoke'
      confirmLoadingLabel='Revoking...'
      isSubmitting={isRevokeOrganizationInviteLoading}
      onClose={onClose}
      onConfirm={handleConfirm}
    />
  );
};
