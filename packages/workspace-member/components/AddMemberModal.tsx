import React from 'react';
import { Modal } from '#/packages/ui';
import { AddMemberForm } from '#/packages/workspace-member/components/AddMemberForm';

export function AddMemberModal(props) {
  return (
    <Modal title={'Add member'} onClose={props.onClose}>
      <AddMemberForm onAdded={props.onAdded} onClose={props.onClose} />
    </Modal>
  );
}
