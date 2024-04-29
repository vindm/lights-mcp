'use client';
import { PlusIcon, UsersIcon } from '@heroicons/react/24/outline';
import { SignalIcon } from '@heroicons/react/24/solid';
import { useFlag } from '@unleash/nextjs';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { useAnalytics } from '#/src/app/analytics';
import { ActionButton, ActionButtonProps } from '#/src/components/ActionButton';
import {
  AdAccountEmptyList,
  OldAdAccountEmptyList
} from '#/src/components/AdAccountList/AdAccountEmptyList';
import { AdAccountList } from '#/src/components/AdAccountList/AdAccountList';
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
  const { data, isLoading } = props;

  return (
    <div id={'home-page'}>
      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <div
        className={classNames(
          'flex flex-col flex-1 gap-y-4 sm:gap-y-8 md:flex-col',
          data?.length ? '' : 'flex-col-reverse'
        )}
      >
        {isLoading || data?.length ? (
          <div
            className={
              'flex flex-col md:flex-row gap-2 md:gap-4 max-md:items-start max-md:items-stretch'
            }
          >
            <Skeleton active={isLoading}>
              <NewReportActionButton
                icon={PlusIcon}
                isDisabled={isLoading || !data?.length}
                color={'primary'}
                iconColor={'primary-5'}
                tip={
                  isLoading || !data?.length
                    ? {
                        content: 'You need to connect your ad accounts first',
                        place: 'bottom'
                      }
                    : null
                }
                iconProps={{ className: 'w-5 h-5 m-1.5' }}
                label={'Create new report'}
                message={'Build a report and grab insights into your creative performance'}
              />
            </Skeleton>
            <Skeleton active={isLoading}>
              <ActionButton
                label={'Manage team members'}
                message={'Collaborate with your team members and build reports together'}
                icon={UsersIcon}
                iconColor={'accent-3'}
                component={Link}
                href={'/settings/members'}
                prefetch
              />
            </Skeleton>
            <Skeleton active={isLoading} className={'w-fit'}>
              <ActionButton
                label={'Manage ad accounts'}
                message={'Connect your accounts to perform queries in less than a second'}
                icon={SignalIcon}
                iconColor={'accent-7'}
                iconProps={{ className: 'w-5 h-5 m-1.5' }}
                component={Link}
                href={'/settings/datasources'}
                prefetch
              />
            </Skeleton>
          </div>
        ) : null}
        {isLoading || data?.length ? (
          <PageSection title={'Connected ad accounts'}>
            <AdAccountList isLoading={isLoading} />
          </PageSection>
        ) : (
          <EmptyScreen />
        )}
      </div>
    </div>
  );
}

const EmptyScreen = () => {
  const analytics = useAnalytics();
  const newEmptyScreenExp = useFlag('superads.new-empty-accounts-screen');

  useEffect(() => {
    analytics.track('home.no-accounts');
    analytics.trackExperiment('superads.new-empty-accounts-screen', newEmptyScreenExp);
  }, []);

  return newEmptyScreenExp ? (
    <PageSection title={'Set up your workspace'}>
      <AdAccountEmptyList />{' '}
    </PageSection>
  ) : (
    <OldAdAccountEmptyList />
  );
};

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
