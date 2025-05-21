'use client';

import { PlusIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import { DialogTrigger } from 'react-aria-components';
import { CreateDimensionForm } from '#/packages/custom-dimension/components/CreateDimensionForm';
import { Button, Modal } from '#/packages/ui';

export const CreateCustomDimensionButton = () => {
  const [addModal, setAddModal] = useState(false);
  return (
    <DialogTrigger onOpenChange={setAddModal} isOpen={addModal}>
      <Button color={'primary'} icon={PlusIcon}>
        Create custom breakdown
      </Button>
      <Modal size={'2xl'} title={'Create custom breakdown'}>
        <CreateDimensionForm
          onSuccess={() => {
            setAddModal(false);
          }}
        />
      </Modal>
    </DialogTrigger>
  );
};
