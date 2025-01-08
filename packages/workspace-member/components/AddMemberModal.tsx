import React from 'react';
import { Modal } from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { AddMemberForm } from '#/packages/workspace-member/components/AddMemberForm';

interface AddMemberModalProps {
  show: boolean;
  onClose: () => void;
  onAdded?: () => void;
  existingUsers?: WorkspaceMember[];
}

export const AddMemberModal: React.FC<AddMemberModalProps> = ({
  show,
  onClose,
  onAdded,
  existingUsers
}) => {
  return (
    <Modal
      title={'Add member'}
      subtitle={'Collaborate with your team members and build reports together'}
      size={'xl'}
      show={show}
      onClose={onClose}
    >
      <AddMemberForm onAdded={onAdded} onClose={onClose} existingUsers={existingUsers} />
    </Modal>
  );
};
