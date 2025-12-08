'use client';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button, Modal } from '#/packages/ui';
import { OrganizationInviteForm } from '../lib/organization-invite-form';

export const AddMemberModalTriggerButton = (props: React.ComponentProps<typeof Button>) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleModalClose = () => {
    setIsOpen(false);
  };

  return (
    <DialogTrigger>
      <Button
        color={'primary'}
        weight={'solid'}
        size={'md'}
        onClick={() => setIsOpen(true)}
        {...props}
      >
        Invite member
      </Button>

      <Modal
        show={isOpen}
        onClose={handleModalClose}
        title='Invite members to the organization'
        subtitle='Collaborate with your team members and build reports together.'
        size='2xl'
      >
        <OrganizationInviteForm onSuccess={handleModalClose} onClose={handleModalClose} />
      </Modal>
    </DialogTrigger>
  );
};
