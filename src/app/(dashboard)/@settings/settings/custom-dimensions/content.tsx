'use client';
import React from 'react';
import {
  CustomDimensionsEmptyList,
  CustomDimensionsList
} from '#/packages/custom-dimension/components/DimensionsList';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { Loader } from '#/packages/ui';
import { PageSection } from '#/src/components/Page/PageSection';

export function PageContent() {
  const { data, isLoading, isSuccess } = useCustomBreakdownQuery();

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
