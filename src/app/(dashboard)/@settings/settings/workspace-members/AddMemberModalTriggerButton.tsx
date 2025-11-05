'use client';
import React, { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import { AddMemberModal } from '#/packages/workspace-member/components/AddMemberModal';

export const AddMemberModalTriggerButton = (props) => {
  const [isOpen, setIsOpen] = useState(false);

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

      <AddMemberModal
        show={isOpen}
        onClose={() => setIsOpen(false)}
        onAdded={() => setIsOpen(false)}
        existingUsers={props.existingUsers}
      />
    </DialogTrigger>
  );
};
