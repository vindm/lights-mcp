'use client';
import React, { useMemo, useState } from 'react';
import { EllipsisHorizontalIcon, QueueListIcon } from '@heroicons/react/20/solid';
import { InformationCircleIcon, PlusIcon, UserPlusIcon } from '@heroicons/react/24/outline';
import {
  Progressbar,
  Spinner,
  DropdownButtonsMenu,
  Modal,
  Skeleton,
  Button,
  classNames
} from '#/packages/ui';
import { platformOptions } from '#/src/constants/PlatformOptions';
import {
  useGetAdAccounts,
  useGetAdAccountsImportStatus,
  useTriggerAdAccountsJob
} from '#/src/api/workspace';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useFindPromotedPages } from '#/src/api/datamodel';
import { NavButton } from '#/src/components/NavButton';
import { AddMemberModal } from '#/src/components/members/AddMemberModal';
import { useCreateContentItem, useGetContentItems } from '#/src/api/contentItem';
import { useAnalytics } from '#/src/app/analytics';
import { useRouter } from 'next/navigation';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

const PageSection = (props) => {
  return (
    <div className={classNames('flex flex-col gap-y-4', props.className)}>
      <div className={'mt-3 flex justify-between items-end gap-x-4'}>
        <div>
          <span className='block text-gray-700 font-semibold'>{props.title}</span>
          {props.subTitle ? (
            <p className={'text-sm font-medium text-gray-500 mt-1'}>{props.subTitle}</p>
          ) : null}
        </div>
        {props.actions}
      </div>

      <div>{props.children}</div>
    </div>
  );
};

const HeroButton = (props) => {
  const { label, message, icon: Icon, ...rest } = props;

  return (
    <Button
      color={'tertiary'}
      size={'lg'}
      className={
        'flex flex-1 pl-4 py-4 pr-6 min-w-[250px] max-w-fit h-auto whitespace-normal gap-4'
      }
      icon={() => (
        <Icon
          className={
            'shrink-0 rounded-full bg-white border border-black/10 w-8 h-8 p-2 text-primary-5 stroke-2'
          }
        />
      )}
      {...rest}
    >
      <div className={'flex flex-col items-start text-left gap-y-1 '}>
        <span className={'text-sm'}>{label}</span>
        <p className={'font-normal text-xs'}>{message}</p>
      </div>
    </Button>
  );
};

function Page() {
  const navigate = useRouter();
  const analytics = useAnalytics();
  const [workspace] = useWorkspace();

  const { data: contentItems = [] } = useGetContentItems(workspace!.id!);
  const { mutateAsync: createContentItem, isLoading: isLoadingCreateContentItem } =
    useCreateContentItem((data) => {
      if (!data.isFolder) {
        navigate.push('/report/' + data.id);
      } else {
        analytics.track('contentItem.create', data);
      }
    });
  const rootId = useMemo(
    () => contentItems.filter((it) => it.isRoot).map((it) => it.id)[0],
    [contentItems]
  );

  const addReport = () => {
    createContentItem({ isFolder: false, parentId: rootId });
  };

  const [inviteModalShown, setInviteModalShown] = useState(false);

  return (
    <div className={'h-screen'}>
      {inviteModalShown && (
        <AddMemberModal
          onClose={() => setInviteModalShown(false)}
          onAdded={() => navigate.push('/settings/members')}
        />
      )}

      <PageHeader
        title={'Home'}
        subtitle={
          'Welcome to Superads, simple and powerful ad analytics that helps everyone make better decisions.'
        }
      />

      <div className={'flex flex-col gap-y-8'}>
        <div className={'flex flex-1 gap-4 flex-wrap max-w-5xl'}>
          <HeroButton
            label={'Create new report'}
            message={'Build a report and grab insights into your creative performance'}
            icon={PlusIcon}
            onClick={() => addReport()}
          />
          <HeroButton
            label={'Invite team members'}
            message={'Collaborate with your team members and build better reports together'}
            icon={UserPlusIcon}
            onClick={() => setInviteModalShown(true)}
          />
        </div>

        <PageSection
          // className={'max-w-6xl'}
          title={'Connected accounts'}
          subTitle={
            'Connect your accounts to perform queries in less than a second powered by our data platform.'
          }
          actions={
            <NavButton to={'/settings/datasources'} color={'secondary'}>
              Manage your accounts
            </NavButton>
          }
        >
          <ConnectedAccounts />
        </PageSection>
      </div>
    </div>
  );
}

export default Page;

const ConnectedAccounts = () => {
  const { data, isLoading, isSuccess } = useGetAdAccounts();
  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const [pageModal, setPageModal] = useState<string | undefined>();

  return isLoading || workAdAccountImportQuery.isLoading ? (
    <div className={'flex flex-col gap-y-3'}>
      <AdAccountItem />
      <AdAccountItem />
    </div>
  ) : data.length > 0 ? (
    <div>
      <div className={'flex flex-col gap-y-2'}>
        {workAdAccountImportQuery.data?.map((adAccount) => (
          <AdAccountItem adAccount={adAccount} setPageModal={setPageModal} />
        ))}
      </div>
      <div className={'p-4 flex items-center text-center justify-center gap-1'}>
        <InformationCircleIcon className={'w-4 h-4 text-gray-500'} />
        <p className={'text-xs text-gray-500'}>
          It can take up to 48 hours for the initial import of Facebook & Instagram data.
        </p>
      </div>
    </div>
  ) : (
    <ConnectAccount />
  );
};

const ConnectAccount = () => {
  return (
    <div
      className={
        'flex flex-col bg-gray-50 border border-neutral-2 p-4 rounded p-6 justify-center items-center'
      }
    >
      <QueueListIcon className={'w-16 h-16 text-neutral-3'} />
      <h1 className={'my-6 text-gray-750 text-xl'}>You haven't connected any Ad Accounts yet</h1>
      <NavButton size={'lg'} color={'primary'} to={'/settings/datasources'}>
        Add your accounts
      </NavButton>
    </div>
  );
};

const AdAccountItem = (props) => {
  const { adAccount, setPageModal } = props;
  const triggerJob = useTriggerAdAccountsJob();
  const platform = platformOptions.find((it) => it.value == adAccount?.type);
  const percentage = Math.ceil(adAccount?.importResult.percentage * 100);

  const dropdown = [
    {
      key: 'page',
      label: 'See connected Facebook pages',
      onClick: () => {
        setPageModal(adAccount.id);
      }
    },
    {
      key: 'sync',
      label: 'Sync now',
      disabled: triggerJob.isSuccess || triggerJob.isLoading,
      onClick: () => {
        triggerJob.mutateAsync(adAccount);
      }
    }
  ];

  return (
    <div className={'flex flex-col rounded border border-black/10 p-4'}>
      <div className='flex gap-4 items-center'>
        <div className='flex-1 flex gap-4 items-center'>
          <Skeleton active={!adAccount}>
            <img className='w-6 h-6 mx-1' src={platform?.imgSrc} />
          </Skeleton>
          <div className={'flex flex-col flex-1 gap-1 items-start'}>
            <Skeleton active={!adAccount}>
              <span className={'text-sm font-medium'}>
                {adAccount?.adsAccountName || 'Ad account name by company'}
              </span>
            </Skeleton>
            <Skeleton active={!adAccount}>
              <span className={'text-xs text-gray-500 font-medium'}>
                {adAccount?.adsAccountId || '356222349028771'}
              </span>
            </Skeleton>
          </div>
        </div>

        <Skeleton active={!adAccount}>
          <div className='w-72 flex gap-3 items-center'>
            <div className='text-xs text-gray-500 font-medium'>Imported {percentage}%</div>
            <Progressbar className='flex-1' percentage={percentage} />
          </div>
        </Skeleton>

        <DropdownButtonsMenu
          size={'md'}
          weight={'ghost'}
          color={'neutral'}
          buttonProps={{ noBorder: true }}
          icon={EllipsisHorizontalIcon}
          items={dropdown}
        />
      </div>
    </div>
  );
};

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
