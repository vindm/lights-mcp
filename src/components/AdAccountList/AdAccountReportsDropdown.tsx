import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Dropdown, DropdownMenu, IMenuItemsGroup, Skeleton, pluralize } from '#/packages/ui';
import { LineChartIcon } from '#/src/components/icons/LineChartIcon';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { useContentItems } from '#/src/hooks/useContentItems';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useContentItemsQuery } from '#/src/queries/useContentItemsQuery';
import { InitialAdBreakdownSpecsConfig } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ContentItem } from '#/src/types/ContentItem';

export const AdAccountReportsDropdownSkeleton = () => (
  <Skeleton active size={'2xs'} wFull className={'max-w-[150px] ml-3'} />
);

const AdAccountReportsDropdownMenu: React.FC<{
  adAccount: AdsAccount;
  accountReports?: ContentItem[];
}> = ({ adAccount, accountReports }) => {
  const [workspace] = useWorkspace();
  const { modelFieldsMap } = useModelFields(adAccount?.id);
  const navigate = useRouter();
  const { createContentItem, isContentItemCreating } = useContentItems({
    onCreated: (data) => navigate.push('/report/' + data.id)
  });

  return (
    <DropdownMenu
      groups={
        [
          accountReports?.length
            ? {
                header: '',
                items: (accountReports || []).map((rep) => ({
                  value: rep.id,
                  label: rep.name || 'Untitled',
                  buttonProps: { size: 'md' },
                  icon: <LineChartIcon className='w-3' />,
                  onClick: () => {
                    navigate.push('/report/' + rep.id);
                  }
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
                onClick: workspace
                  ? () =>
                      createContentItem({
                        specs: initModelSpecs(
                          {
                            config: {
                              adsAccountId: adAccount?.id
                            } as InitialAdBreakdownSpecsConfig
                          },
                          {
                            workspace,
                            modelFieldsMap
                          }
                        )
                      })
                  : undefined
              }
            ]
          }
        ].filter(Boolean) as IMenuItemsGroup[]
      }
    />
  );
};

export const AdAccountReportsDropdown: React.FC<{ adAccount: AdsAccount; isLoading: boolean }> = ({
  adAccount,
  isLoading
}) => {
  const { data: reports, isLoading: isReportsLoading } = useContentItemsQuery(
    adAccount?.workspaceId
  );

  const accountReports = reports?.filter(
    (report) => !report.deletedAt && report.specs?.config?.adsAccountId === adAccount?.id
  );

  const [isDropdownOpened, setDropdownOpened] = useState(false);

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
          <LineChartIcon className='w-4 h-4 text-gray-600 opacity-90' />
          <span className={'truncate'}>
            {accountReports?.length || 0} {pluralize(accountReports?.length || 0, 'report')}
          </span>
        </span>
      }
      onOpenChange={(isOpen) => {
        setDropdownOpened(isOpen);
      }}
      open={isDropdownOpened}
    >
      {isDropdownOpened && (
        <AdAccountReportsDropdownMenu adAccount={adAccount} accountReports={accountReports} />
      )}
    </Dropdown>
  );
};
