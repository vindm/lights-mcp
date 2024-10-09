'use client';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import { Modal } from '#/packages/ui';
import { CreateWorkspaceForm } from './CreateWorkspaceForm';

const cleanFormState = { name: '', adAccounts: [] };
interface CreateWorkspaceModalProps {
  show?: boolean;
  setOpen?: (value: boolean) => void;
}
export default function CreateWorkspaceModal(props: CreateWorkspaceModalProps) {
  const form = useRef<{ reset: any }>();
  const navigate = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (form.current) {
      form.current.reset(cleanFormState);
    }
  }, [props.show]);

  return (
    <Modal
      show={Boolean(props.show)}
      onClose={() => props.setOpen?.(false)}
      title={'Create workspace'}
    >
      {({ close }) => (
        <CreateWorkspaceForm
          onSuccess={() => {
            close();
            if (pathname.startsWith('/report')) {
              navigate.replace('/');
            }
          }}
        />
      )}
    </Modal>
  );
}
