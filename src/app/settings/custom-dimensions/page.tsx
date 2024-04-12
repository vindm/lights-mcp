import React from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageContent } from './content';

export const dynamic = 'force-dynamic';

async function DimensionsPage() {
  return (
    <div>
      <PageHeader
        title={'Custom dimensions'}
        subtitle={'Break down your naming conventions into attributes'}
      />

      <PageContent />
    </div>
  );
}

export default DimensionsPage;
