'use client';
import React, { useEffect, useRef } from 'react';
import { Modal } from '#/src/components/Modal';
import { CreateWorkspaceForm } from '../CreateWorkspaceForm';

const cleanFormState = { name: '', adAccounts: [] };
interface CreateWorkspaceModalProps {
  show: boolean;
  setOpen: (value: boolean) => void;
}
export default function CreateWorkspaceModal(props: CreateWorkspaceModalProps) {
  const form = useRef<{ reset: any }>();

  useEffect(() => {
    if (form.current) {
      form.current.reset(cleanFormState);
    }
  }, [props.show]);

  return (
    <Modal
      absoluteHeader={false}
      show={props.show}
      onClose={() => props.setOpen(false)}
      title={'Create workspace'}
    >
      <CreateWorkspaceForm onSuccess={() => props.setOpen(false)} />
    </Modal>
  );
}
