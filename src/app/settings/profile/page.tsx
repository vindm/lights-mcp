import React from 'react';
import { Profile } from '#/src/app/settings/profile/Profile';
import { PageHeader } from '#/src/components/Page/PageHeader';

export default async function Page() {
  return (
    <div>
      <PageHeader title={'Profile'} />
      <Profile />
    </div>
  );
}
