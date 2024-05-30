import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Dropdown, DropdownMenu, Skeleton, pluralize } from '#/packages/ui';
import chartIcon from '#/src/assets/icons/chart-line.svg';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { useContentItems } from '#/src/hooks/useContentItems';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useContentItemsQuery } from '#/src/queries/useContentItemsQuery';

export const AdAccountReportsDropdownSkeleton = (props) => (
  <Skeleton active size={'2xs'} wFull className={'max-w-[150px] ml-3'} />
);
export const AdAccountReportsDropdown = (props) => {
  const { adAccount, isLoading } = props;

  const [workspace] = useWorkspace();
  const { modelFieldsMap } = useModelFields(adAccount?.id);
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

  return isLoading || isReportsLoading ? (
    <AdAccountReportsDropdownSkeleton />
  ) : (
    <Dropdown
      size={'md'}
      color={'neutral'}
      weight={'ghost'}
      type={'menu'}
      buttonProps={{ noBorder: true, className: 'truncate' }}
      label={
        <span className={'flex gap-x-3 text-xs text-gray-900 font-medium truncate items-center'}>
          <img src={chartIcon.src} className='w-4 h-4 text-gray-600 opacity-90' />
          <span className={'truncate'}>
            {accountReports?.length} {pluralize(accountReports?.length, 'report')}
          </span>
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
                    specs: initModelSpecs(
                      {
                        config: {
                          adsAccountId: adAccount?.id
                        }
                      },
                      {
                        workspace,
                        modelFieldsMap
                      }
                    )
                  })
              }
            ]
          }
        ].filter(Boolean)}
      />
    </Dropdown>
  );
};
