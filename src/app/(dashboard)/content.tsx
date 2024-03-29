'use client';
import { PlusIcon, UsersIcon } from '@heroicons/react/24/outline';
import { SignalIcon } from '@heroicons/react/24/solid';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Loader } from '#/packages/ui';
import { ActionButton, ActionButtonProps } from '#/src/components/ActionButton';
import { AdAccountEmptyList } from '#/src/components/AdAccountList/AdAccountEmptyList';
import { AdAccountList } from '#/src/components/AdAccountList/AdAccountList';
import { NavButton } from '#/src/components/NavButton';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { PageSection } from '#/src/components/Page/PageSection';
import { useContentItems } from '#/src/hooks/useContentItems';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';

export function DashboardHome() {
  const navigate = useRouter();
  const { data, isLoading } = useAdAccountsQuery();

  return <DashboardHomeContent navigate={navigate} data={data} isLoading={isLoading} />;
}

export function DashboardHomeContent(props) {
  const { navigate, data, isLoading } = props;

  return (
    <div id={'home-page'} className={'flex flex-col min-h-full'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <div className={'flex flex-col flex-1 gap-y-8'}>
        {/*<div className={'flex flex-col sm:flex-row gap-4 flex-wrap'}>*/}
        {/*  <NewReportActionButton*/}
        {/*    icon={PlusIcon}*/}
        {/*    isDisabled={isLoading || !data?.length}*/}
        {/*    tip={*/}
        {/*      isLoading || !data?.length*/}
        {/*        ? {*/}
        {/*            content: 'You need to connect your ad accounts first',*/}
        {/*            place: 'bottom'*/}
        {/*          }*/}
        {/*        : null*/}
        {/*    }*/}
        {/*    iconColor={'primary-5'}*/}
        {/*    iconProps={{ className: 'w-5 h-5 m-1.5' }}*/}
        {/*    label={'Create new report'}*/}
        {/*    message={'Build a report and grab insights into your creative performance'}*/}
        {/*  />*/}
        {/*  <ActionButton*/}
        {/*    label={'Manage team members'}*/}
        {/*    message={'Collaborate with your team members and build reports together'}*/}
        {/*    icon={UsersIcon}*/}
        {/*    iconColor={'accent-6'}*/}
        {/*    onClick={() => navigate.push('/settings/members')}*/}
        {/*  />*/}
        {/*  <ActionButton*/}
        {/*    label={'Manage ad accounts'}*/}
        {/*    message={'Connect your accounts to perform queries in less than a second'}*/}
        {/*    icon={SignalIcon}*/}
        {/*    iconColor={'accent-7'}*/}
        {/*    iconProps={{ className: 'w-5 h-5 m-1.5' }}*/}
        {/*    onClick={() => navigate.push('/settings/datasources')}*/}
        {/*  />*/}
        {/*</div>*/}

        {isLoading ? (
          <Loader />
        ) : data?.length ? (
          <PageSection
            title={'Connected accounts'}
            // actions={
            //   <NavButton to={'/settings/datasources'} color={'secondary'}>
            //     Add account
            //   </NavButton>
            // }
          >
            <AdAccountList withAddBtn />
          </PageSection>
        ) : (
          <div className={'flex flex-1 justify-start items-center pb-[212px]'}>
            <AdAccountEmptyList withAddBtn />
          </div>
        )}
      </div>
    </div>
  );
}

const NewReportActionButton: React.FC<ActionButtonProps> = (props) => {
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
