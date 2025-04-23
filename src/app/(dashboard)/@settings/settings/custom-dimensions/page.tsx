'use client';
import React from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageContent } from './content';
import { CreateCustomDimensionButton } from './CreateCustomDimensionButton';

export const dynamic = 'force-dynamic';

function DimensionsPage() {
  return (
    <div data-testid='custom-dimensions-page'>
      <PageHeader
        title={'Custom breakdowns'}
        subtitle={'Create custom breakdowns using your naming convention'}
        actions={CreateCustomDimensionButton}
        disableToggleSidebar
      />

      <PageContent />
    </div>
  );
}

export default DimensionsPage;
