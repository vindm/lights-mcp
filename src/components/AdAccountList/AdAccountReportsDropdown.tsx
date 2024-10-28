import { PlusIcon } from '@heroicons/react/20/solid';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useCreateContentItems } from '#/packages/content-item/hooks/useCreateContentItems';
import { ContentItem, ContentItemType } from '#/packages/content-item/types/ContentItem';
import {
  contentItemName,
  isFolderContentItem,
  isRootContentItem
} from '#/packages/content-item/utils/type';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Dropdown, DropdownMenu, IMenuItemsGroup, Skeleton, pluralize } from '#/packages/ui';
import { LineChartIcon } from '#/packages/ui/src/icons/LineChartIcon';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { initModelSpecs } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { InitialAdBreakdownSpecsConfig } from '#/src/types/AdBreakdownModel';

export const AdAccountReportsDropdownSkeleton = () => (
  <Skeleton active size={'2xs'} wFull className={'max-w-[150px] ml-3'} />
);

const AdAccountReportsDropdownMenu: React.FC<{
  adAccount: AdsAccount;
  accountReports?: ContentItem[];
}> = ({ adAccount, accountReports }) => {
  const analytics = useAnalytics();
  const [workspace] = useWorkspace();
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds([adAccount?.id]);
  const navigate = useRouter();
  const { createContentItem, isContentItemCreating } = useCreateContentItems({
    source: 'account-snippet',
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
                  label: contentItemName(rep),
                  buttonProps: { size: 'md' },
                  icon: <LineChartIcon className='w-3' />,
                  onClick: () => {
                    analytics.track('contentItem.navigate', {
                      source: 'account-snippet',
                      type: ContentItemType.BREAKDOWN_REPORT
                    });
                    navigate.push('/report/' + rep.id);
                  }
                }))
              }
            : null
          // {
          //   header: '',
          //   items: [
          //     {
          //       buttonProps: { size: 'md', isLoading: isContentItemCreating },
          //       label: 'Create report',
          //       icon: PlusIcon,
          //       onClick: workspace
          //         ? () =>
          //             createContentItem({
          //               specs: initModelSpecs(
          //                 {
          //                   config: {
          //                     adsAccountIds: [adAccount?.id].filter(Boolean)
          //                   } as InitialAdBreakdownSpecsConfig
          //                 },
          //                 {
          //                   workspace,
          //                   modelFieldsMap
          //                 }
          //               )
          //             })
          //         : undefined
          //     }
          //   ]
          // }
        ].filter(Boolean) as IMenuItemsGroup[]
      }
    />
  );
};

export const AdAccountReportsDropdown: React.FC<{ adAccount: AdsAccount; isLoading: boolean }> = ({
  adAccount,
  isLoading
}) => {
  const { contentItems, isContentItemsLoading } = useContentItems();
  const accountReports = contentItems.filter(
    (item) =>
      (item.type === ContentItemType.BREAKDOWN_REPORT ||
        (!isRootContentItem(item) && !isFolderContentItem(item))) &&
      item.specs?.config?.adsAccountIds?.includes(adAccount?.id)
  );

  const [isDropdownOpened, setDropdownOpened] = useState(false);

  return isLoading || isContentItemsLoading ? (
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
            Used in {accountReports?.length || 0} {pluralize(accountReports?.length || 0, 'report')}
          </span>
        </span>
      }
      onOpenChange={(isOpen) => {
        setDropdownOpened(isOpen);
      }}
      open={isDropdownOpened}
    >
      <AdAccountReportsDropdownMenu adAccount={adAccount} accountReports={accountReports} />
    </Dropdown>
  );
};
