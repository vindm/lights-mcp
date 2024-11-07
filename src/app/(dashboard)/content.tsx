'use client';
import { PlusIcon, SignalIcon, UsersIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { UpgradeAlert } from '#/packages/subscription/components/UpgradeAlert';
import { Skeleton, classNames } from '#/packages/ui';
import { ActionButton, ActionButtonProps } from '#/src/components/ActionButton';
import { OldAdAccountEmptyList } from '#/src/components/AdAccountList/AdAccountEmptyList';
import { AdAccountList } from '#/src/components/AdAccountList/AdAccountList';
import { LatestContentItems } from '#/src/components/LatestBoards/LatestContentItems';
import { PageSection } from '#/src/components/Page/PageSection';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export default function DashboardHome() {
  const [workspace, , isLoading] = useWorkspace();
  const data = workspace?.adsAccount;

  return (
    <div
      className={classNames(
        'flex flex-col flex-1 gap-y-4 sm:gap-y-8 md:flex-col',
        data?.length ? '' : 'flex-col-reverse'
      )}
    >
      <UpgradeAlert />

      {isLoading || data?.length ? (
        <>
          <PageSection title={'Quick actions'}>
            <QuickActions hasAccounts={Boolean(data?.length)} isLoading={isLoading} />
          </PageSection>

          <LatestContentItems />
        </>
      ) : null}

      {data?.length ? (
        <PageSection title={'Connected ad accounts'}>
          <AdAccountList />
        </PageSection>
      ) : (
        <EmptyScreen />
      )}
    </div>
  );
}
const QuickActions = (props) => {
  const { isLoading, hasAccounts } = props;

  return (
    <div
      className={'flex flex-col md:flex-row gap-2 md:gap-4 max-md:items-start max-md:items-stretch'}
    >
      <Skeleton active={isLoading}>
        <NewReportActionButton
          icon={PlusIcon}
          isDisabled={isLoading || !hasAccounts}
          // color={'primary'}
          iconColor={'primary-500'}
          tip={
            isLoading || !hasAccounts
              ? {
                  content: 'You need to connect ad accounts first',
                  place: 'bottom'
                }
              : null
          }
          iconProps={{ className: 'w-5 h-5 m-1.5' }}
          label={'Create new board'}
          message={'Build reports and grab insights into your creative performance'}
          data-userflow-id={'new-report-button'}
        />
      </Skeleton>
      <Skeleton active={isLoading}>
        <ActionButton
          label={'Manage team members'}
          message={'Collaborate with your team members and build reports together'}
          icon={UsersIcon}
          iconColor={'primary-500'}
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
          iconColor={'primary-500'}
          iconProps={{ className: 'w-5 h-5 m-1.5' }}
          component={Link}
          href={'/settings/datasources'}
          prefetch
        />
      </Skeleton>
    </div>
  );
};

const EmptyScreen = () => {
  const analytics = useAnalytics();

  useEffect(() => {
    analytics.track('home.no-accounts');
  }, []);

  return <OldAdAccountEmptyList />;
};

const NewReportActionButton: React.FC<ActionButtonProps> = (props) => {
  const navigate = useRouter();
  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'home-quick-action',
    onCreated: (data) => navigate.push('/board/' + data.id)
  });

  return (
    <ActionButton
      {...props}
      isLoading={isContentItemCreating}
      onClick={() => createContentItem({ isFolder: true })}
    />
  );
};
