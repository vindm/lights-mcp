'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useState } from 'react';
import { Button, Loader, Modal, Spinner } from '#/packages/ui';
import { CreateDimensionForm } from '#/src/components/CustomDimension/CreateDimensionForm';
import {
  CustomDimensionsEmptyList,
  CustomDimensionsList
} from '#/src/components/CustomDimension/DimensionsList';
import { useCustomBreakdownQuery } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageSection } from '#/src/components/Page/PageSection';

export function PageContent() {
  const { data, isLoading, isSuccess } = useCustomBreakdownQuery();
  const [addModal, setAddModal] = useState(false);

  return (
    <div>
      {addModal && (
        <Modal
          show
          size={'2xl'}
          onClose={() => setAddModal(false)}
          title={'Create custom dimension'}
        >
          <CreateDimensionForm
            dimensions={data}
            onSuccess={() => {
              setAddModal(false);
            }}
          />
        </Modal>
      )}

      {isLoading && <Loader />}
      {isSuccess && (
        <PageSection
          title={''}
          actions={
            data?.length > 0 ? (
              <Button onClick={() => setAddModal(true)} color={'secondary'} icon={PlusIcon}>
                Add dimension
              </Button>
            ) : null
          }
        >
          {data?.length > 0 && <CustomDimensionsList data={data} />}
          {data?.length == 0 && (
            <CustomDimensionsEmptyList triggerAddButton={() => setAddModal(true)} />
          )}
        </PageSection>
      )}
    </div>
  );
}
