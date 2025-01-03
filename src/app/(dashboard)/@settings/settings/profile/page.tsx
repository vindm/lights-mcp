'use client';
import React from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { Profile } from './Profile';

export default function ProfilePage() {
  return (
    <div data-testid='profile-page'>
      <PageHeader title={'Profile'} disableToggleSidebar />
      <Profile />
    </div>
  );
}
