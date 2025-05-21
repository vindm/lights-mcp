import { PlusIcon } from '@heroicons/react/20/solid';
import { CogIcon } from '@heroicons/react/24/outline';
import React, { useRef, useState } from 'react';
import type { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Button, Modal } from '#/packages/ui';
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
        <Modal show size={'2xl'} onClose={() => setEditModal(null)} title={'Edit custom breakdown'}>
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
          title={'Create custom breakdown'}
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

export const CustomDimensionsEmptyList: React.FC = () => {
  const [addModal, setAddModal] = useState(false);

  return (
    <>
      {addModal && (
        <Modal
          show
          size={'2xl'}
          onClose={() => setAddModal(false)}
          title={'Create custom breakdown'}
        >
          <CreateDimensionForm
            onSuccess={() => {
              setAddModal(false);
            }}
          />
        </Modal>
      )}
      <div className={'flex flex-col p-4 rounded p-6 pb-9 justify-center items-center'}>
        <div className={'flex items-center justify-center bg-secondary-100 rounded-full p-7'}>
          <CogIcon className={'w-7 h-7 text-secondary-500'} />
        </div>
        <h1 className={'text-gray-750 text-lg font-medium text-center my-6'}>
          You haven't created any custom breakdown yet
        </h1>
        <Button size={'md'} color={'primary'} onClick={() => setAddModal(true)} icon={PlusIcon}>
          Add custom breakdown
        </Button>
      </div>
    </>
  );
};
