'use client';
import React from 'react';
import { Loader } from '#/packages/ui';
import {
  CustomDimensionsEmptyList,
  CustomDimensionsList
} from '#/src/components/CustomDimension/DimensionsList';
import { useCustomBreakdownQuery } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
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
