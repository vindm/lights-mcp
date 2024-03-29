import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Dropdown, DropdownMenu, Skeleton, pluralize } from '#/packages/ui';
import chartIcon from '#/src/assets/icons/chart-line.svg';
import { useContentItems } from '#/src/hooks/useContentItems';
import { useContentItemsQuery } from '#/src/queries/useContentItemsQuery';

export const AdAccountReportsDropdown = (props) => {
  const { adAccount } = props;

  const { data: reports, isLoading: isReportsLoading } = useContentItemsQuery(
    adAccount?.workspaceId
  );
  const navigate = useRouter();
  const accountReports = reports?.filter(
    (report) => !report.deletedAt && report.specs?.config?.adsAccountId === adAccount?.id
  );
  const { createContentItem, isContentItemCreating } = useContentItems({
    onCreated: (data) => navigate.push('/report/' + data.id)
  });

  console.log(reports);

  return isReportsLoading ? (
    <Skeleton active size={'2xs'} wFull className={'max-w-[150px]'} />
  ) : (
    <Dropdown
      size={'md'}
      color={'neutral'}
      weight={'ghost'}
      type={'menu'}
      buttonProps={{ noBorder: true }}
      label={
        <span className={'flex gap-x-3 text-xs text-gray-500 font-medium px-1'}>
          <img src={chartIcon.src} className='w-3 text-gray-500' />
          {accountReports?.length} {pluralize(accountReports?.length, 'report')}
        </span>
      }
    >
      <DropdownMenu
        groups={[
          accountReports?.length
            ? {
                header: '',
                items: (accountReports || []).map((rep) => ({
                  label: rep.name || 'Untitled',
                  buttonProps: { size: 'md' },
                  icon: <img src={chartIcon.src} className='w-3' />,
                  onClick: () => navigate.push('/report/' + rep.id)
                }))
              }
            : null,
          {
            header: '',
            items: [
              {
                buttonProps: { size: 'md', isLoading: isContentItemCreating },
                label: 'Create report',
                icon: PlusIcon,
                onClick: () =>
                  createContentItem({
                    specs: {
                      config: {
                        adsAccountId: adAccount?.adsAccountId
                      }
                    }
                  })
              }
            ]
          }
        ].filter(Boolean)}
      />
    </Dropdown>
  );
};
