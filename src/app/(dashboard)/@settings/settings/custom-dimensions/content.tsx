'use client';
import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useState } from 'react';
import { Button, Loader, Modal } from '#/packages/ui';
import { CreateDimensionForm } from '#/src/components/CustomDimension/CreateDimensionForm';
import {
  CustomDimensionsEmptyList,
  CustomDimensionsList
} from '#/src/components/CustomDimension/DimensionsList';
import { useCustomBreakdownQuery } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import { PageSection } from '#/src/components/Page/PageSection';
import { CreateCustomDimensionButton } from './CreateCustomDimensionButton';

export function PageContent() {
  const { data, isLoading, isSuccess } = useCustomBreakdownQuery();
  const [addModal, setAddModal] = useState(false);

  return (
    <div>
      {isLoading && <Loader />}
      {isSuccess && (
        <PageSection title={''}>
          {data?.length > 0 && <CustomDimensionsList data={data} />}
          {data?.length == 0 && <CustomDimensionsEmptyList />}
        </PageSection>
      )}
    </div>
  );
}
