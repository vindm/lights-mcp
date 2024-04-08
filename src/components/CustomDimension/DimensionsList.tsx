import { VariableIcon } from '@heroicons/react/20/solid';
import { CubeIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { Button, Modal } from '#/packages/ui';
import connectionPng from '#/src/assets/illustartions/connection.png';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { CreateDimensionForm } from './CreateDimensionForm';
import { DeleteDimensionModal } from './DeleteDimensionModal';
import { CustomDimensionsListItem } from './DimensionsListItem';
import { EditDimensionForm } from './EditDimensionForm';

export const CustomDimensionsList: React.FC<{
  data: CustomDimension[];
}> = (props) => {
  const { data } = props;

  const referenceValueRef = useRef<string | undefined>(undefined);
  const [editModal, setEditModal] = useState<CustomDimension | null>(null);
  const [deleteModal, setDeleteModal] = useState<CustomDimension | null>(null);
  const [duplicateModal, setDuplicateModal] = useState<CustomDimension | null>(null);

  return (
    <div>
      {deleteModal && (
        <DeleteDimensionModal item={deleteModal} onClose={() => setDeleteModal(null)} />
      )}
      {editModal && (
        <Modal show size={'2xl'} onClose={() => setEditModal(null)} title={'Edit custom dimension'}>
          <EditDimensionForm
            value={editModal}
            dimensions={data}
            referenceValue={referenceValueRef.current}
            onSuccess={() => setEditModal(null)}
          />
        </Modal>
      )}
      {duplicateModal && (
        <Modal
          show
          size={'2xl'}
          onClose={() => setDuplicateModal(null)}
          title={'Create custom dimension'}
        >
          <CreateDimensionForm
            value={duplicateModal}
            dimensions={data}
            onSuccess={() => setDuplicateModal(null)}
          />
        </Modal>
      )}
      <ul className={'flex flex-col gap-y-2'}>
        {data.map((it) => (
          <li key={it.name}>
            <CustomDimensionsListItem
              item={it}
              onEdit={(opts) => {
                referenceValueRef.current = opts?.referenceValue;
                setEditModal(it);
              }}
              onRemove={() => setDeleteModal(it)}
              onDuplicate={() => setDuplicateModal({ ...it, name: '' })}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export const CustomDimensionsEmptyList: React.FC<{
  triggerAddButton: () => void;
}> = (props) => {
  return (
    <div className={'flex flex-col p-4 rounded p-6 pb-9 justify-center items-center'}>
      <Image
        src={connectionPng.src}
        alt={'dimensions-illustration'}
        width={200}
        height={(connectionPng.height / connectionPng.width) * 200}
      />
      <h1 className={'my-6 text-gray-750 text-lg text-center'}>
        You haven't created any custom dimension yet
      </h1>
      <Button size={'lg'} color={'secondary'} onClick={() => props.triggerAddButton()}>
        Add custom dimension
      </Button>
    </div>
  );
};
