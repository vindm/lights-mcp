'use client';
import React from 'react';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '#/packages/ui';
import { AddMemberModal } from '#/packages/workspace-member/components/AddMemberModal';

export const AddMemberModalTriggerButton = (props) => {
  return (
    <DialogTrigger>
      <Button color={'secondary'} weight={'solid'} className={'xl:hidden'} size={'md'} {...props}>
        Invite member
      </Button>
      <AddMemberModal />
    </DialogTrigger>
  );
};
