'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { PlusIcon, UsersIcon } from '@heroicons/react/24/outline';
import { SignalIcon } from '@heroicons/react/24/solid';
import { Modal, Spinner } from '#/packages/ui';
import { useContentItems } from '#/src/hooks/useContentItems';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageSection } from '#/src/components/Page/PageSection';
import { NavButton } from '#/src/components/NavButton';
import { ActionButton } from '#/src/components/ActionButton';
import { AdAccountList } from '#/src/components/AdAccountList/AdAccountList';
import { useFindPromotedPages } from '#/src/queries/useFindPromotedPages';

const NewReportActionButton = (props) => {
  const navigate = useRouter();
  const { createContentItem, isContentItemCreating } = useContentItems({
    onCreated: (data) => navigate.push('/report/' + data.id)
  });

  return (
    <ActionButton
      {...props}
      isLoading={isContentItemCreating}
      onClick={() => createContentItem()}
    />
  );
};

function Page() {
  const navigate = useRouter();

  return (
    <div className={'h-screen'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <div className={'flex flex-col gap-y-8'}>
        <div className={'flex flex-1 flex-col sm:flex-row gap-4 flex-wrap'}>
          <NewReportActionButton
            icon={PlusIcon}
            label={'Create new report'}
            message={'Build a report and grab insights into your creative performance'}
          />
          <ActionButton
            label={'Manage team members'}
            message={'Collaborate with your team members and build reports together'}
            icon={UsersIcon}
            onClick={() => navigate.push('/settings/members')}
          />
          <ActionButton
            label={'Manage ad accounts'}
            message={'Connect your accounts to perform queries in less than a second'}
            icon={SignalIcon}
            onClick={() => navigate.push('/settings/members')}
          />
        </div>

        <PageSection
          title={'Connected accounts'}
          actions={
            <NavButton to={'/settings/datasources'} color={'secondary'} weight={'outline'}>
              Add account
            </NavButton>
          }
        >
          <AdAccountList />
        </PageSection>
      </div>
    </div>
  );
}

export default Page;

function PromotedPagesModal(props) {
  const findPromotedPages = useFindPromotedPages(props.accountId);
  return (
    <Modal show={true} onClose={props.onClose}>
      <h3>Connected Facebook pages</h3>
      {findPromotedPages.isLoading && (
        <div>
          <Spinner />
        </div>
      )}
      {(findPromotedPages.data || []).map((it) => (
        <div key={it.pageId} className={'flex flex-col rounded border border-neutral-2 p-4'}>
          <div className='flex gap-2 items-center'>
            <div className='flex-1 flex gap-4 items-center'>
              <div className={'flex flex-col flex-1'}>
                <a href={it.link} target='_blank' className={'text-sm font-medium'}>
                  {it.pageName}
                </a>
                <span className={'text-xs text-gray-500'}>{it.pageId}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </Modal>
  );
}
