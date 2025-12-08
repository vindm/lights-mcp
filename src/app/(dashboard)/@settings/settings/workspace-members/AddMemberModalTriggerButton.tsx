'use client';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button, Modal } from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { AddMemberModal } from '#/packages/workspace-member/components/AddMemberModal';
import { WorkspaceInviteForm } from '../lib/workspace-invite-form';

type AddMemberModalTriggerButtonProps = React.ComponentProps<typeof Button> & {
  hasOrganization: boolean;
  existingUsers?: WorkspaceMember[];
};

export const AddMemberModalTriggerButton = ({
  existingUsers,
  hasOrganization,
  ...props
}: AddMemberModalTriggerButtonProps) => {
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

      {hasOrganization ? (
        <Modal
          show={isOpen}
          onClose={handleModalClose}
          title='Invite members to the workspace'
          subtitle='Collaborate with your team members and build reports seamlessly'
          size='xl'
        >
          <WorkspaceInviteForm onSuccess={handleModalClose} onClose={handleModalClose} />
        </Modal>
      ) : (
        <AddMemberModal
          show={isOpen}
          onClose={() => setIsOpen(false)}
          onAdded={() => setIsOpen(false)}
          existingUsers={existingUsers}
        />
      )}
    </DialogTrigger>
  );
};
