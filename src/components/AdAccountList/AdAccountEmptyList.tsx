import { PlusIcon } from '@heroicons/react/20/solid';
import { SignalIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { BookDemoModal } from './BookDemoModal';
import { EmptyScreen } from '../Page/EmptyScreen';

export const OldAdAccountEmptyList = () => {
  return (
    <>
      <BookDemoModal />
      <EmptyScreen
        title={'Connect your first account'}
        subtitle={
          'Get started by adding your first ad account to unlock insights into your ads data'
        }
        Icon={SignalIcon}
        buttonLabel={'Connect ad accounts'}
        buttonProps={{ icon: PlusIcon, to: '/settings/datasources' }}
        secondaryButtonLabel={'Or invite a team member to help'}
        secondaryButtonProps={{ to: '/settings/workspace-members' }}
      />
    </>
  );
};
