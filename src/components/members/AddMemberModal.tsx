import React from 'react';
import { Modal } from '#/packages/ui';
import { AddMemberForm } from '#/src/components/members/AddMemberForm';

export function AddMemberModal(props) {
  return (
    <Modal title={'Add member'} show={true} onClose={props.onClose}>
      <AddMemberForm onAdded={props.onAdded} onClose={props.onClose} />
    </Modal>
  );
}
