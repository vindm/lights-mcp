'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useState } from 'react';
import { Button, Modal, Spinner } from '#/packages/ui';
import { CreateDimensionForm } from '#/src/components/CustomDimension/CreateDimensionForm';
import {
  CustomDimensionsEmptyList,
  CustomDimensionsList
} from '#/src/components/CustomDimension/DimensionsList';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageSection } from '#/src/components/Page/PageSection';
import { useCustomBreakdownQuery } from '#/src/queries/useCustomDimensionsQuery';

export function PageContent() {
  const { data, isLoading, isSuccess } = useCustomBreakdownQuery();
  const [addModal, setAddModal] = useState(false);

  return (
    <div>
      <PageHeader
        title={'Custom dimensions'}
        subtitle={'Break down your naming conventions into attributes'}
      />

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

      {isLoading && <Spinner />}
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
